import React from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Captions,
  Maximize2,
  HardDriveDownload,
} from "lucide-react";
import { TtsVoiceName } from "../hooks/useLecturePlayer";

interface VideoControlsProps {
  isPlaying: boolean;
  progress: number;
  activeDuration: number;
  sceneIndex: number;
  totalScenes: number;
  playbackRate: number;
  voiceEnabled: boolean;
  voiceName: TtsVoiceName;
  showSubtitles: boolean;
  cachedSceneCount: number;
  onTogglePlay: () => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onReplayScene: () => void;
  onScrub: (nextProgress: number) => void;
  onChangeRate: (rate: number) => void;
  onToggleVoice: () => void;
  onChangeVoice: (voice: TtsVoiceName) => void;
  onToggleSubtitles: () => void;
  onFullscreen: () => void;
  onOpenOfflineHub: () => void;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

const VOICE_OPTIONS: { id: TtsVoiceName; label: string }[] = [
  { id: "Charon", label: "صوت أستاذ عميق" },
  { id: "Kore", label: "صوت واضح هادئ" },
  { id: "Puck", label: "صوت حيوي سريع" },
  { id: "Fenrir", label: "صوت رصين" },
];

export const VideoControls: React.FC<VideoControlsProps> = ({
  isPlaying,
  progress,
  activeDuration,
  sceneIndex,
  totalScenes,
  playbackRate,
  voiceEnabled,
  voiceName,
  showSubtitles,
  cachedSceneCount,
  onTogglePlay,
  onPrevScene,
  onNextScene,
  onReplayScene,
  onScrub,
  onChangeRate,
  onToggleVoice,
  onChangeVoice,
  onToggleSubtitles,
  onFullscreen,
  onOpenOfflineHub,
}) => {
  const currentSec = progress * activeDuration;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/95 p-4 shadow-lg">
      {/* Timeline Scrubber */}
      <div className="flex items-center gap-3" dir="ltr">
        <span className="w-11 text-right font-mono text-xs text-slate-400 tabular-nums">
          {formatTime(currentSec)}
        </span>
        <input
          type="range"
          min={0}
          max={1000}
          value={Math.round(progress * 1000)}
          onChange={(e) => onScrub(Number(e.target.value) / 1000)}
          aria-label="شريط التقدم الزمني للمشهد"
          className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-500"
        />
        <span className="w-11 font-mono text-xs text-slate-400 tabular-nums">
          {formatTime(activeDuration)}
        </span>
      </div>

      {/* Main Transport Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {/* Playback Cluster */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevScene}
            disabled={sceneIndex === 0}
            title="المشهد السابق"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/60 text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="flex h-10 items-center gap-2 rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-500 whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4 fill-current" />
                <span>إيقاف مؤقت</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>تشغيل الشرح</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNextScene}
            disabled={sceneIndex >= totalScenes - 1}
            title="المشهد التالي"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/60 text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onReplayScene}
            title="إعادة كتابة المشهد بالقلم"
            className="flex h-10 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/60 px-3 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>إعادة القلم</span>
          </button>
        </div>

        {/* Audio, Speed & Display Cluster */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented Speed Selector */}
          <div className="flex items-center rounded-lg border border-slate-800 bg-slate-950/60 p-1" dir="ltr">
            {SPEED_OPTIONS.map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => onChangeRate(rate)}
                className={`rounded-md px-2 py-1 font-mono text-xs transition-colors tabular-nums ${
                  playbackRate === rate
                    ? "bg-sky-600 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>

          {/* Voice Persona Select */}
          <select
            value={voiceName}
            onChange={(e) => onChangeVoice(e.target.value as TtsVoiceName)}
            disabled={!voiceEnabled}
            aria-label="اختيار نبرة صوت المدرس"
            className="h-10 rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 text-xs font-medium text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:opacity-45"
          >
            {VOICE_OPTIONS.map((v) => (
              <option key={v.id} value={v.id} className="bg-slate-900">
                {v.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onToggleVoice}
            title={voiceEnabled ? "كتم الصوت الذكي" : "تفعيل الصوت الذكي"}
            className={`flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              voiceEnabled
                ? "border-sky-500/40 bg-sky-500/15 text-sky-300"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            {voiceEnabled ? (
              <>
                <Volume2 className="h-4 w-4" />
                <span>الصوت مفعّل</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4" />
                <span>صامت</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenOfflineHub}
            title="تجهيز للعمل أوفلاين والتثبيت"
            className={`flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              cachedSceneCount >= totalScenes
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "border-slate-800 bg-slate-950/60 text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <HardDriveDownload className="h-4 w-4" />
            <span>أوفلاين ({cachedSceneCount}/{totalScenes})</span>
          </button>

          <button
            type="button"
            onClick={onToggleSubtitles}
            title="إظهار / إخفاء الترجمة النصية"
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
              showSubtitles
                ? "border-sky-500/40 bg-sky-500/15 text-sky-300"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Captions className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onFullscreen}
            title="ملء الشاشة"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/60 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
