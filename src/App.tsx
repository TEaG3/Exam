import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, Download, Square, WifiOff, X } from "lucide-react";
import { CHAPTERS, LECTURE_SCENES } from "./data/lectureScenes";
import { useLecturePlayer } from "./hooks/useLecturePlayer";
import { useOnlineStatus, usePWAInstall } from "./hooks/usePWAInstall";
import { WhiteboardStage } from "./components/WhiteboardStage";
import { VideoControls } from "./components/VideoControls";
import { LectureSidebar } from "./components/LectureSidebar";
import { OfflineHubModal } from "./components/OfflineHubModal";
import { LectureChapterId } from "./types/whiteboard";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [offlineModalOpen, setOfflineModalOpen] = useState(false);

  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const {
    sceneIndex,
    currentScene,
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
    clearAudioError,
  } = useLecturePlayer({
    scenes: LECTURE_SCENES,
    canvasRef,
  });

  const handleJumpChapter = useCallback(
    (chapterId: LectureChapterId) => {
      const idx = LECTURE_SCENES.findIndex((sc) => sc.chapterId === chapterId);
      if (idx >= 0) {
        selectScene(idx, true);
      }
    },
    [selectScene]
  );

  const handleFullscreen = useCallback(() => {
    const el = stageContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  // Keyboard shortcuts for natural video control
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "ArrowLeft") {
        if (sceneIndex < LECTURE_SCENES.length - 1) {
          selectScene(sceneIndex + 1, isPlaying);
        }
      } else if (e.code === "ArrowRight") {
        if (sceneIndex > 0) {
          selectScene(sceneIndex - 1, isPlaying);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPlaying, sceneIndex, selectScene, togglePlay]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Three-Zone Top Bar Contract */}
      <header className="border-b border-slate-800/90 bg-slate-950/95 px-6 py-3.5">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              selectScene(0, false);
            }}
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            المكائن والمحولات · السبورة البيضاء
          </a>

          {/* Zone 2: Concise single-line Chapter Navigation Links */}
          <nav
            aria-label="فصول المحاضرات"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400"
          >
            {CHAPTERS.map((ch) => {
              const isActiveChapter = currentScene.chapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleJumpChapter(ch.id)}
                  className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActiveChapter
                      ? "border-sky-500 text-white font-semibold"
                      : "border-transparent hover:text-slate-100"
                  }`}
                >
                  {ch.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action (Export WebM Video) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleRecording}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isRecording
                  ? "bg-rose-600 text-white hover:bg-rose-500"
                  : "bg-sky-600 text-white hover:bg-sky-500"
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>إيقاف وحفظ الفيديو</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>تصدير فيديو WebM</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Zone Educational Video Studio */}
      <main className="mx-auto w-full max-w-[1520px] flex-1 px-4 py-5 sm:px-6">
        {/* Clean inline scene header metadata (zero-pill) */}
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{currentScene.chapterTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{currentScene.pdfPages}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                المشهد {sceneIndex + 1} / {LECTURE_SCENES.length}
              </span>
            </div>
            <h1 className="mt-1 text-xl sm:text-2xl font-bold text-white text-balance">
              {currentScene.title}
            </h1>
          </div>
        </div>

        {/* Audio error notice if Gemini TTS failed/quota */}
        {audioError && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{audioError} (يستمر الرسم التلقائي على السبورة بالمؤقت)</span>
            </div>
            <button
              type="button"
              onClick={clearAudioError}
              aria-label="إغلاق التنبيه"
              className="rounded p-1 text-amber-300 hover:bg-amber-500/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
          {/* Primary Stage: Whiteboard + Transport Controls */}
          <div className="space-y-4 lg:col-span-8 xl:col-span-9">
            <WhiteboardStage
              scene={currentScene}
              progress={progress}
              isPlaying={isPlaying}
              isLoadingAudio={isLoadingAudio}
              showSubtitles={showSubtitles}
              isRecording={isRecording}
              canvasRef={canvasRef}
              stageContainerRef={stageContainerRef}
              onTogglePlay={togglePlay}
            />

            <VideoControls
              isPlaying={isPlaying}
              progress={progress}
              activeDuration={activeDuration}
              sceneIndex={sceneIndex}
              totalScenes={LECTURE_SCENES.length}
              playbackRate={playbackRate}
              voiceEnabled={voiceEnabled}
              voiceName={voiceName}
              showSubtitles={showSubtitles}
              cachedSceneCount={cachedSceneCount}
              onTogglePlay={togglePlay}
              onPrevScene={() => selectScene(sceneIndex - 1, isPlaying)}
              onNextScene={() => selectScene(sceneIndex + 1, isPlaying)}
              onReplayScene={replayScene}
              onScrub={scrubProgress}
              onChangeRate={changePlaybackRate}
              onToggleVoice={toggleVoice}
              onChangeVoice={changeVoiceName}
              onToggleSubtitles={() => setShowSubtitles((s) => !s)}
              onFullscreen={handleFullscreen}
              onOpenOfflineHub={() => setOfflineModalOpen(true)}
            />
          </div>

          {/* Concept & Chapter Deck Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3 lg:h-[calc(100vh-12rem)] lg:min-h-[540px]">
            <LectureSidebar
              scenes={LECTURE_SCENES}
              activeSceneIndex={sceneIndex}
              activeProgress={progress}
              isPlaying={isPlaying}
              onSelectScene={(idx) => selectScene(idx, true)}
            />
          </div>
        </div>
      </main>

      {/* Offline Connectivity Indicator */}
      {!isOnline && (
        <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
          <WifiOff className="h-4 w-4 shrink-0" />
          <span>وضع عدم الاتصال (أوفلاين) — تعمل السبورة والمشاهد المحفوظة</span>
        </div>
      )}

      {/* Offline Pack & Desktop/iPad Install Guide Modal */}
      <OfflineHubModal
        open={offlineModalOpen}
        onClose={() => setOfflineModalOpen(false)}
        totalScenes={LECTURE_SCENES.length}
        cachedSceneCount={cachedSceneCount}
        isDownloadingOffline={isDownloadingOffline}
        downloadProgress={downloadProgress}
        isOnline={isOnline}
        isInstallable={isInstallable}
        isInstalled={isInstalled}
        isIOS={isIOS}
        onDownloadAllAudio={() => void downloadAllOfflineAudio()}
        onClearAudio={() => void clearOfflineCache()}
        onInstallPWA={install}
        onExportVideo={toggleRecording}
      />
    </div>
  );
}
