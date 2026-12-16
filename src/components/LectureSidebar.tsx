import React, { useState } from "react";
import { BookOpen, Calculator, FileText, Play } from "lucide-react";
import { CHAPTERS } from "../data/lectureScenes";
import { WhiteboardScene } from "../types/whiteboard";

interface LectureSidebarProps {
  scenes: WhiteboardScene[];
  activeSceneIndex: number;
  activeProgress: number;
  isPlaying: boolean;
  onSelectScene: (index: number) => void;
}

type DeckTab = "chapters" | "formulas" | "script";

export const LectureSidebar: React.FC<LectureSidebarProps> = ({
  scenes,
  activeSceneIndex,
  activeProgress,
  isPlaying,
  onSelectScene,
}) => {
  const [tab, setTab] = useState<DeckTab>("chapters");
  const currentScene = scenes[activeSceneIndex];

  return (
    <aside className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/95 shadow-lg overflow-hidden">
      {/* Segmented Tab Bar */}
      <div className="border-b border-slate-800 p-2">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => setTab("chapters")}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === "chapters"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>المواضيع ({scenes.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("formulas")}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === "formulas"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Calculator className="h-3.5 w-3.5 shrink-0" />
            <span>القوانين</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("script")}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === "script"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span>نص الشرح</span>
          </button>
        </div>
      </div>

      {/* Deck Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {tab === "chapters" && (
          <div className="space-y-4">
            {CHAPTERS.map((chapter) => {
              const chapterScenes = scenes
                .map((sc, idx) => ({ sc, idx }))
                .filter((item) => item.sc.chapterId === chapter.id);

              return (
                <div key={chapter.id} className="space-y-1.5">
                  <div className="flex items-center justify-between px-1.5 text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">
                      {chapter.label}
                    </span>
                    <span className="tabular-nums">{chapter.pdfRange}</span>
                  </div>

                  <div className="space-y-1">
                    {chapterScenes.map(({ sc, idx }) => {
                      const isActive = idx === activeSceneIndex;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => onSelectScene(idx)}
                          className={`w-full rounded-lg border p-2.5 text-right transition-colors ${
                            isActive
                              ? "border-sky-500/60 bg-sky-500/10 text-white"
                              : "border-transparent bg-slate-950/50 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 text-xs text-slate-400">
                                <span className="font-mono tabular-nums">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{sc.pdfPages}</span>
                              </div>
                              <p className="mt-1 text-sm font-semibold leading-snug text-slate-100">
                                {sc.title}
                              </p>
                            </div>
                            <span
                              className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                                isActive
                                  ? "bg-sky-600 text-white"
                                  : "bg-slate-800 text-slate-400"
                              }`}
                            >
                              <Play className="h-3.5 w-3.5 fill-current" />
                            </span>
                          </div>

                          {isActive && (
                            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
                              <div
                                className="h-full bg-sky-500 transition-[width] duration-100"
                                style={{
                                  width: `${Math.round(
                                    (isPlaying ? activeProgress : activeProgress || 0.04) * 100
                                  )}%`,
                                }}
                              />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "formulas" && currentScene && (
          <div className="space-y-3">
            <div className="text-xs text-slate-400 px-1">
              <span>ملخص قوانين المشهد الحالي</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{currentScene.pdfPages}</span>
            </div>

            {currentScene.keyFormulas.map((item, i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-800 bg-slate-950/70 p-3.5 space-y-2"
              >
                <div className="text-xs font-semibold text-sky-400">
                  {item.title}
                </div>
                <div
                  dir="ltr"
                  className="rounded-md bg-slate-900 px-3 py-2 font-mono text-sm font-bold text-white text-center overflow-x-auto"
                >
                  {item.expression}
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === "script" && currentScene && (
          <div className="space-y-3">
            <div className="text-xs text-slate-400 px-1">
              <span>النص الصوتي الكامل</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{currentScene.title}</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 text-sm leading-loose text-slate-200">
              {currentScene.narrationText}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
