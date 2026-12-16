import React, { useEffect, useMemo } from "react";
import { Play, Loader2, Captions } from "lucide-react";
import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  renderWhiteboardFrame,
} from "../engine/whiteboardRenderer";
import { WhiteboardScene } from "../types/whiteboard";

interface WhiteboardStageProps {
  scene: WhiteboardScene;
  progress: number;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  showSubtitles: boolean;
  isRecording: boolean;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  stageContainerRef: React.RefObject<HTMLDivElement | null>;
  onTogglePlay: () => void;
}

export const WhiteboardStage: React.FC<WhiteboardStageProps> = ({
  scene,
  progress,
  isPlaying,
  isLoadingAudio,
  showSubtitles,
  isRecording,
  canvasRef,
  stageContainerRef,
  onTogglePlay,
}) => {
  const activeSubtitle = useMemo(() => {
    if (!showSubtitles) return null;
    const match = scene.subtitles.find(
      (cue) => progress >= cue.start && progress <= cue.end
    );
    return match?.text ?? (progress > 0 ? scene.subtitles[scene.subtitles.length - 1]?.text : null);
  }, [progress, scene.subtitles, showSubtitles]);

  // Continuous render loop for crisp strokes + live magnetic flux / current pulses
  useEffect(() => {
    let rafId = 0;
    const renderProgress = !isPlaying && progress === 0 ? 0.24 : progress;
    const renderLoop = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          renderWhiteboardFrame(ctx, scene, renderProgress, nowMs / 1000);
        }
      }
      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [canvasRef, scene, progress, isPlaying]);

  return (
    <div
      ref={stageContainerRef}
      className="relative w-full overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900 shadow-2xl"
    >
      {/* Tactile whiteboard outer bezel */}
      <div className="relative aspect-video w-full bg-white">
        <canvas
          ref={canvasRef}
          width={BOARD_WIDTH}
          height={BOARD_HEIGHT}
          onClick={onTogglePlay}
          className="h-full w-full cursor-pointer object-contain select-none"
        />

        {/* Recording indicator (real active MediaRecorder telemetry only) */}
        {isRecording && (
          <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-md bg-rose-600/95 px-3 py-1.5 text-xs font-semibold text-white shadow">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            <span>جاري تسجيل الفيديو WebM</span>
          </div>
        )}

        {/* Loading voice overlay */}
        {isLoadingAudio && (
          <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 rounded-md bg-slate-900/85 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm">
            <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
            <span>جاري تحضير الصوت الذكي...</span>
          </div>
        )}

        {/* Center Start Play Overlay when paused at beginning */}
        {!isPlaying && progress < 0.02 && !isLoadingAudio && (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label="بدء تشغيل فيديو السبورة"
            className="group absolute inset-0 flex flex-col items-center justify-center bg-slate-950/15 transition-colors hover:bg-slate-950/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-900/90 text-white shadow-xl transition-transform duration-200 group-hover:scale-105">
              <Play className="h-8 w-8 fill-current translate-x-0.5" />
            </span>
            <span className="mt-3 rounded-lg bg-slate-900/90 px-4 py-1.5 text-sm font-semibold text-white shadow">
              تشغيل الشرح بالصوت والقلم
            </span>
          </button>
        )}

        {/* Subtitle Overlay Bar */}
        {activeSubtitle && (progress > 0.01 || isPlaying) && (
          <div className="pointer-events-none absolute inset-x-6 bottom-5 flex justify-center">
            <div className="flex max-w-4xl items-center gap-2.5 rounded-lg bg-slate-950/88 px-5 py-2.5 text-center text-sm md:text-base font-medium leading-relaxed text-white shadow-lg backdrop-blur-sm">
              <Captions className="h-4 w-4 shrink-0 text-sky-400" />
              <span>{activeSubtitle}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
