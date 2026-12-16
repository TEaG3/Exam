import { useCallback, useEffect, useRef, useState } from "react";
import { WhiteboardScene } from "../types/whiteboard";
import {
  clearAllOfflineAudio,
  countOfflineAudioForVoice,
  getOfflineAudio,
  saveOfflineAudio,
} from "../utils/offlineAudioStore";

export type TtsVoiceName = "Charon" | "Kore" | "Puck" | "Fenrir" | "Zephyr";

interface UseLecturePlayerOptions {
  scenes: WhiteboardScene[];
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function useLecturePlayer({ scenes, canvasRef }: UseLecturePlayerOptions) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceName, setVoiceName] = useState<TtsVoiceName>("Charon");
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [activeDuration, setActiveDuration] = useState<number>(
    scenes[0]?.fallbackDurationSec ?? 22
  );
  const [isRecording, setIsRecording] = useState(false);

  // Offline audio pack state
  const [cachedSceneCount, setCachedSceneCount] = useState(0);
  const [isDownloadingOffline, setIsDownloadingOffline] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const downloadAbortRef = useRef(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const bufferCacheRef = useRef<Map<string, AudioBuffer>>(new Map());
  const inflightFetchRef = useRef<Map<string, Promise<AudioBuffer | null>>>(new Map());
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const sceneIndexRef = useRef(sceneIndex);
  sceneIndexRef.current = sceneIndex;
  const playbackRateRef = useRef(playbackRate);
  playbackRateRef.current = playbackRate;
  const voiceEnabledRef = useRef(voiceEnabled);
  voiceEnabledRef.current = voiceEnabled;

  // Timing tracking for RAF loop
  const playSessionRef = useRef<{
    id: number;
    startPerfMs: number;
    startProgress: number;
    durationSec: number;
    usingAudio: boolean;
  }>({
    id: 0,
    startPerfMs: 0,
    startProgress: 0,
    durationSec: scenes[0]?.fallbackDurationSec ?? 22,
    usingAudio: false,
  });

  const refreshCachedCount = useCallback(async () => {
    const ids = scenes.map((s) => s.id);
    const count = await countOfflineAudioForVoice(ids, voiceName);
    setCachedSceneCount(count);
  }, [scenes, voiceName]);

  useEffect(() => {
    void refreshCachedCount();
  }, [refreshCachedCount]);

  const ensureAudioContext = useCallback((): AudioContext => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const dest = ctx.createMediaStreamDestination();
      audioCtxRef.current = ctx;
      mediaDestRef.current = dest;
    }
    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const stopAudioSource = useCallback(() => {
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.onended = null;
        sourceNodeRef.current.stop();
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore already stopped source
      }
      sourceNodeRef.current = null;
    }
  }, []);

  const fetchSceneAudio = useCallback(
    async (
      scene: WhiteboardScene,
      voice: TtsVoiceName,
      silentPreload = false
    ): Promise<AudioBuffer | null> => {
      const cacheKey = `${scene.id}::${voice}`;
      const existing = bufferCacheRef.current.get(cacheKey);
      if (existing) return existing;

      const inflight = inflightFetchRef.current.get(cacheKey);
      if (inflight) return inflight;

      const task = (async (): Promise<AudioBuffer | null> => {
        try {
          // 1. Try IndexedDB offline storage first (works 100% offline!)
          const offlineBuf = await getOfflineAudio(scene.id, voice);
          if (offlineBuf) {
            const ctx = ensureAudioContext();
            // decodeAudioData detaches its input buffer, so pass a slice
            const decoded = await ctx.decodeAudioData(offlineBuf.slice(0));
            bufferCacheRef.current.set(cacheKey, decoded);
            if (!silentPreload) setAudioError(null);
            return decoded;
          }

          if (!navigator.onLine) {
            if (!silentPreload) {
              setAudioError(
                "أنت الآن في وضع عدم الاتصال وهذا المشهد غير محفوظ صوتياً بعد — يستمر العرض بالقلم."
              );
            }
            return null;
          }

          // 2. Fetch from server-side Gemini TTS and persist to IndexedDB
          const res = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: scene.narrationText,
              voiceName: voice,
              style:
                "Warm, authoritative Arabic university electrical engineering lecturer explaining concepts clearly on a whiteboard, moderate pace",
            }),
          });

          const data = (await res.json()) as {
            audioBase64?: string;
            error?: string;
          };

          if (!res.ok || !data.audioBase64) {
            if (!silentPreload) {
              setAudioError(data.error ?? "تعذر تحميل الصوت الذكي لهذا المشهد.");
            }
            return null;
          }

          const arrayBuf = base64ToArrayBuffer(data.audioBase64);
          await saveOfflineAudio(scene.id, voice, arrayBuf);
          void refreshCachedCount();

          const ctx = ensureAudioContext();
          const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
          bufferCacheRef.current.set(cacheKey, decoded);
          if (!silentPreload) {
            setAudioError(null);
          }
          return decoded;
        } catch (err: unknown) {
          if (!silentPreload) {
            const msg =
              err instanceof Error ? err.message : "خطأ في الاتصال بالخادم الصوتي";
            setAudioError(msg);
          }
          return null;
        } finally {
          inflightFetchRef.current.delete(cacheKey);
        }
      })();

      inflightFetchRef.current.set(cacheKey, task);
      return task;
    },
    [ensureAudioContext, refreshCachedCount]
  );

  const downloadAllOfflineAudio = useCallback(async () => {
    if (isDownloadingOffline) {
      downloadAbortRef.current = true;
      return;
    }

    downloadAbortRef.current = false;
    setIsDownloadingOffline(true);
    setDownloadProgress(0);

    try {
      for (let i = 0; i < scenes.length; i++) {
        if (downloadAbortRef.current) break;
        const sc = scenes[i];
        const existing = await getOfflineAudio(sc.id, voiceName);
        if (!existing && navigator.onLine) {
          const res = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: sc.narrationText,
              voiceName,
              style:
                "Warm, authoritative Arabic university electrical engineering lecturer explaining concepts clearly on a whiteboard, moderate pace",
            }),
          });
          const data = (await res.json()) as {
            audioBase64?: string;
            error?: string;
          };
          if (res.ok && data.audioBase64) {
            const buf = base64ToArrayBuffer(data.audioBase64);
            await saveOfflineAudio(sc.id, voiceName, buf);
          } else if (res.status === 429) {
            setAudioError("تم الوصول للحد المؤقت لتوليد الصوت — اكتمل حفظ المشاهد المتاحة.");
            break;
          }
        }
        setDownloadProgress(i + 1);
        await refreshCachedCount();
      }
    } finally {
      setIsDownloadingOffline(false);
      await refreshCachedCount();
    }
  }, [isDownloadingOffline, refreshCachedCount, scenes, voiceName]);

  const clearOfflineCache = useCallback(async () => {
    await clearAllOfflineAudio();
    bufferCacheRef.current.clear();
    setCachedSceneCount(0);
    setDownloadProgress(0);
  }, []);

  const stopRecording = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== "inactive") {
      rec.stop();
    }
    setIsRecording(false);
  }, []);

  const startPlaybackAt = useCallback(
    async (targetIndex: number, startProg: number) => {
      const scene = scenes[targetIndex];
      if (!scene) return;

      stopAudioSource();
      const sessionId = playSessionRef.current.id + 1;
      playSessionRef.current.id = sessionId;

      const clampedStart = Math.max(0, Math.min(0.995, startProg));
      setProgress(clampedStart);

      if (voiceEnabledRef.current) {
        setIsLoadingAudio(true);
        const audioBuf = await fetchSceneAudio(scene, voiceName, false);
        setIsLoadingAudio(false);

        if (
          playSessionRef.current.id !== sessionId ||
          !isPlayingRef.current ||
          sceneIndexRef.current !== targetIndex
        ) {
          return;
        }

        if (audioBuf) {
          const ctx = ensureAudioContext();
          const source = ctx.createBufferSource();
          source.buffer = audioBuf;
          source.playbackRate.value = playbackRateRef.current;
          source.connect(ctx.destination);
          if (mediaDestRef.current) {
            source.connect(mediaDestRef.current);
          }

          const durationSec = audioBuf.duration;
          const offsetSec = clampedStart * durationSec;
          setActiveDuration(durationSec);

          playSessionRef.current = {
            id: sessionId,
            startPerfMs: performance.now(),
            startProgress: clampedStart,
            durationSec,
            usingAudio: true,
          };

          source.start(0, offsetSec);
          sourceNodeRef.current = source;

          const nextScene = scenes[targetIndex + 1];
          if (nextScene) {
            void fetchSceneAudio(nextScene, voiceName, true);
          }
          return;
        }
      }

      const fallbackDur = scene.fallbackDurationSec;
      setActiveDuration(fallbackDur);
      playSessionRef.current = {
        id: sessionId,
        startPerfMs: performance.now(),
        startProgress: clampedStart,
        durationSec: fallbackDur,
        usingAudio: false,
      };
    },
    [ensureAudioContext, fetchSceneAudio, scenes, stopAudioSource, voiceName]
  );

  useEffect(() => {
    if (!isPlaying) {
      stopAudioSource();
      return;
    }

    let rafId = 0;
    const tick = () => {
      if (!isPlayingRef.current) return;
      const sess = playSessionRef.current;
      if (!isLoadingAudio && sess.durationSec > 0) {
        const elapsedSec =
          ((performance.now() - sess.startPerfMs) / 1000) * playbackRateRef.current;
        const nextProg = sess.startProgress + elapsedSec / sess.durationSec;

        if (nextProg >= 1) {
          setProgress(1);
          if (sceneIndexRef.current < scenes.length - 1) {
            const nextIdx = sceneIndexRef.current + 1;
            setSceneIndex(nextIdx);
            setProgress(0);
            void startPlaybackAt(nextIdx, 0);
            return;
          } else {
            setIsPlaying(false);
            stopAudioSource();
            if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
              stopRecording();
            }
            return;
          }
        } else {
          setProgress(nextProg);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isLoadingAudio, scenes.length, startPlaybackAt, stopAudioSource, stopRecording]);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      setIsPlaying(false);
      stopAudioSource();
    } else {
      ensureAudioContext();
      const startFrom = progressRef.current >= 0.995 ? 0 : progressRef.current;
      setIsPlaying(true);
      void startPlaybackAt(sceneIndexRef.current, startFrom);
    }
  }, [ensureAudioContext, startPlaybackAt, stopAudioSource]);

  const selectScene = useCallback(
    (index: number, autoPlay = true) => {
      const bounded = Math.max(0, Math.min(scenes.length - 1, index));
      stopAudioSource();
      playSessionRef.current.id += 1;
      setSceneIndex(bounded);
      setProgress(0);
      setAudioError(null);
      setActiveDuration(scenes[bounded]?.fallbackDurationSec ?? 22);

      if (autoPlay) {
        ensureAudioContext();
        setIsPlaying(true);
        void startPlaybackAt(bounded, 0);
      } else {
        setIsPlaying(false);
      }
    },
    [ensureAudioContext, scenes, startPlaybackAt, stopAudioSource]
  );

  const replayScene = useCallback(() => {
    ensureAudioContext();
    setProgress(0);
    setIsPlaying(true);
    void startPlaybackAt(sceneIndexRef.current, 0);
  }, [ensureAudioContext, startPlaybackAt]);

  const scrubProgress = useCallback(
    (nextProg: number) => {
      const clamped = Math.max(0, Math.min(1, nextProg));
      setProgress(clamped);
      if (isPlayingRef.current) {
        void startPlaybackAt(sceneIndexRef.current, clamped);
      }
    },
    [startPlaybackAt]
  );

  const changePlaybackRate = useCallback(
    (rate: number) => {
      const curProg = progressRef.current;
      setPlaybackRate(rate);
      playbackRateRef.current = rate;
      if (isPlayingRef.current) {
        void startPlaybackAt(sceneIndexRef.current, curProg);
      }
    },
    [startPlaybackAt]
  );

  const toggleVoice = useCallback(() => {
    const next = !voiceEnabledRef.current;
    setVoiceEnabled(next);
    voiceEnabledRef.current = next;
    setAudioError(null);
    if (isPlayingRef.current) {
      void startPlaybackAt(sceneIndexRef.current, progressRef.current);
    }
  }, [startPlaybackAt]);

  const changeVoiceName = useCallback(
    (nextVoice: TtsVoiceName) => {
      setVoiceName(nextVoice);
      setAudioError(null);
      if (isPlayingRef.current && voiceEnabledRef.current) {
        setTimeout(() => {
          void startPlaybackAt(sceneIndexRef.current, progressRef.current);
        }, 20);
      }
    },
    [startPlaybackAt]
  );

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === "undefined") {
      setAudioError("المتصفح لا يدعم تسجيل الفيديو المباشر.");
      return;
    }

    ensureAudioContext();
    const canvasStream = canvas.captureStream(30);
    const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
    if (mediaDestRef.current) {
      const audioTracks = mediaDestRef.current.stream.getAudioTracks();
      tracks.push(...audioTracks);
    }

    const combinedStream = new MediaStream(tracks);
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
      ? "video/webm;codecs=vp9,opus"
      : MediaRecorder.isTypeSupported("video/webm")
        ? "video/webm"
        : "";

    try {
      recordedChunksRef.current = [];
      const recorder = mimeType
        ? new MediaRecorder(combinedStream, { mimeType })
        : new MediaRecorder(combinedStream);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, {
          type: mimeType || "video/webm",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `whiteboard-lecture-${sceneIndexRef.current + 1}.webm`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        setIsRecording(false);
      };

      recorder.start(250);
      mediaRecorderRef.current = recorder;
      setIsRecording(true);

      if (!isPlayingRef.current) {
        setIsPlaying(true);
        const startFrom = progressRef.current >= 0.99 ? 0 : progressRef.current;
        void startPlaybackAt(sceneIndexRef.current, startFrom);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "تعذر بدء تسجيل الفيديو";
      setAudioError(msg);
      setIsRecording(false);
    }
  }, [canvasRef, ensureAudioContext, isRecording, startPlaybackAt, stopRecording]);

  useEffect(() => {
    return () => {
      stopAudioSource();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    };
  }, [stopAudioSource]);

  return {
    sceneIndex,
    currentScene: scenes[sceneIndex],
    isPlaying,
    progress,
    playbackRate,
    voiceEnabled,
    voiceName,
    isLoadingAudio,
    audioError,
    activeDuration,
    isRecording,
    cachedSceneCount,
    isDownloadingOffline,
    downloadProgress,
    togglePlay,
    selectScene,
    replayScene,
    scrubProgress,
    changePlaybackRate,
    toggleVoice,
    changeVoiceName,
    toggleRecording,
    downloadAllOfflineAudio,
    clearOfflineCache,
    clearAudioError: () => setAudioError(null),
  };
}
