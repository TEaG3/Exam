import React from "react";
import {
  CheckCircle2,
  Download,
  HardDriveDownload,
  Laptop,
  Loader2,
  Share,
  Tablet,
  Trash2,
  Video,
  WifiOff,
  X,
} from "lucide-react";

interface OfflineHubModalProps {
  open: boolean;
  onClose: () => void;
  totalScenes: number;
  cachedSceneCount: number;
  isDownloadingOffline: boolean;
  downloadProgress: number;
  isOnline: boolean;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onDownloadAllAudio: () => void;
  onClearAudio: () => void;
  onInstallPWA: () => Promise<boolean>;
  onExportVideo: () => void;
}

export const OfflineHubModal: React.FC<OfflineHubModalProps> = ({
  open,
  onClose,
  totalScenes,
  cachedSceneCount,
  isDownloadingOffline,
  downloadProgress,
  isOnline,
  isInstallable,
  isInstalled,
  isIOS,
  onDownloadAllAudio,
  onClearAudio,
  onInstallPWA,
  onExportVideo,
}) => {
  if (!open) return null;

  const allAudioCached = cachedSceneCount >= totalScenes;
  const pct = isDownloadingOffline
    ? Math.round((downloadProgress / totalScenes) * 100)
    : Math.round((cachedSceneCount / totalScenes) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offline-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <h2
              id="offline-modal-title"
              className="text-lg font-bold text-white"
            >
              التشغيل أوفلاين والتثبيت على الأجهزة
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              سطح المكتب · المتصفح · الآيباد (iPadOS Safari)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[78vh] overflow-y-auto p-6 space-y-6">
          {!isOnline && (
            <div className="flex items-center gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <WifiOff className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                أنت غير متصل بالإنترنت حالياً. المشاهد المحفوظة والرسوم تعمل أوفلاين بالكامل.
              </span>
            </div>
          )}

          {/* Step 1: Cache Audio Offline in IndexedDB */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-white">
                  <HardDriveDownload className="h-5 w-5 text-sky-400" />
                  <span>١. حفظ الشرح الصوتي على الجهاز (أوفلاين)</span>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  الرسوم والقلم والنصوص تُحفظ تلقائياً في المتصفح. اضغط هنا لحفظ الشرح الصوتي لجميع المشاهد ({totalScenes} مشهداً) داخل ذاكرة جهازك للعمل بدون إنترنت.
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-sky-400 tabular-nums">
                {cachedSceneCount} / {totalScenes}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full transition-[width] duration-200 ${
                  allAudioCached ? "bg-emerald-500" : "bg-sky-500"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onDownloadAllAudio}
                disabled={!isOnline && !isDownloadingOffline}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-colors ${
                  isDownloadingOffline
                    ? "bg-rose-600 hover:bg-rose-500"
                    : allAudioCached
                      ? "bg-emerald-600 hover:bg-emerald-500"
                      : "bg-sky-600 hover:bg-sky-500"
                } disabled:opacity-45`}
              >
                {isDownloadingOffline ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>جاري التحميل ({downloadProgress}/{totalScenes}) — إيقاف</span>
                  </>
                ) : allAudioCached ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>جميع الأصوات محفوظة وجاهزة أوفلاين</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>تحميل جميع الأصوات للعمل أوفلاين</span>
                  </>
                )}
              </button>

              {cachedSceneCount > 0 && !isDownloadingOffline && (
                <button
                  type="button"
                  onClick={onClearAudio}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>مسح ذاكرة الصوت</span>
                </button>
              )}
            </div>
          </div>

          {/* Step 2: Install on Desktop / Browser / iPad */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Desktop & Browser PWA */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Laptop className="h-4 w-4 text-sky-400" />
                <span>٢. سطح المكتب والمتصفح</span>
              </div>
              {isInstalled ? (
                <p className="text-xs leading-relaxed text-emerald-400">
                  التطبيق مثبت ويعمل حالياً بوضع التطبيق المستقل (أوفلاين).
                </p>
              ) : isInstallable ? (
                <>
                  <p className="text-xs leading-relaxed text-slate-400">
                    ثبّت السبورة كتطبيق مستقل على Windows أو Mac لفتحه من سطح المكتب مباشرة بدون إنترنت.
                  </p>
                  <button
                    type="button"
                    onClick={() => void onInstallPWA()}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
                  >
                    <Download className="h-4 w-4" />
                    <span>تثبيت كتطبيق على سطح المكتب</span>
                  </button>
                </>
              ) : (
                <p className="text-xs leading-relaxed text-slate-400">
                  في Chrome أو Edge: اضغط أيقونة التثبيت في شريط العنوان بالأعلى (أو قائمة المتصفح ← تثبيت التطبيق / Install App) ليظهر على سطح المكتب ويعمل بدون إنترنت.
                </p>
              )}
            </div>

            {/* iPad / iOS Safari */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Tablet className="h-4 w-4 text-sky-400" />
                <span>٣. الآيباد (iPad Safari)</span>
              </div>
              <ol className="space-y-1.5 text-xs leading-relaxed text-slate-300">
                <li className="flex items-start gap-1.5">
                  <span className="font-mono text-sky-400">1.</span>
                  <span>افتح هذا الرابط في متصفح <strong>Safari</strong> على الآيباد.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-mono text-sky-400">2.</span>
                  <span>
                    اضغط زر المشاركة{" "}
                    <Share className="inline h-3.5 w-3.5 text-sky-400" /> في شريط Safari.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-mono text-sky-400">3.</span>
                  <span>
                    اختر <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong>.
                  </span>
                </li>
              </ol>
              {isIOS && (
                <p className="text-xs text-sky-400">
                  تم التعرف على جهاز Apple — اتبع الخطوات أعلاه بعد تحميل الصوت.
                </p>
              )}
            </div>
          </div>

          {/* Step 3: Standalone Video File Option */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Video className="h-4 w-4 text-sky-400" />
                <span>أو احفظها كملف فيديو مستقل (WebM)</span>
              </div>
              <p className="text-xs text-slate-400">
                يمكنك تسجيل أي مشهد أو المحاضرة كاملة وتنزيلها كملف فيديو للمشاهدة عبر أي مشغل.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExportVideo();
              }}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              بدء تسجيل الفيديو
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
