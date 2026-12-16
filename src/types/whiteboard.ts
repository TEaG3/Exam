export type MarkerColor =
  | "#1e293b" // Marker Ink Black
  | "#0369a1" // Engineering Blue
  | "#be123c" // Crimson Accent
  | "#047857" // Emerald Green
  | "#b45309" // Amber / Copper
  | "#6d28d9"; // Deep Violet

export type LectureChapterId =
  | "cover"
  | "lecture-1"
  | "lecture-2"
  | "lecture-3"
  | "lecture-4";

export interface Point {
  x: number;
  y: number;
}

export interface DrawElementBase {
  id: string;
  startAt: number; // Normalized 0..1 within scene
  endAt: number;   // Normalized 0..1 within scene
  color?: MarkerColor;
  strokeWidth?: number;
  liveEffect?: "fluxPulse" | "currentPulse" | "none";
}

export interface HeadingElement extends DrawElementBase {
  type: "heading";
  text: string;
  x: number;
  y: number;
  align?: "right" | "left" | "center";
  dir?: "rtl" | "ltr";
  fontSize?: number;
  underline?: boolean;
}

export interface TextElement extends DrawElementBase {
  type: "text";
  text: string;
  x: number;
  y: number;
  align?: "right" | "left" | "center";
  dir?: "rtl" | "ltr";
  fontSize?: number;
  bold?: boolean;
  mono?: boolean;
  maxWidth?: number;
}

export interface FormulaElement extends DrawElementBase {
  type: "formula";
  formula: string;
  label?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize?: number;
  fillTint?: string;
}

export interface PathElement extends DrawElementBase {
  type: "path";
  points: Point[];
  dashed?: boolean;
  arrowEnd?: boolean;
  arrowStart?: boolean;
  smooth?: boolean;
}

export interface RectElement extends DrawElementBase {
  type: "rect";
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: string;
  dashed?: boolean;
}

export interface CircleElement extends DrawElementBase {
  type: "circle";
  cx: number;
  cy: number;
  r: number;
  startAngle?: number;
  endAngle?: number;
  fill?: string;
}

export interface CoilElement extends DrawElementBase {
  type: "coil";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  turns: number;
  amplitude: number;
  side?: 1 | -1;
}

export interface ResistorElement extends DrawElementBase {
  type: "resistor";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  peaks?: number;
  amplitude?: number;
}

export interface HighlightElement extends DrawElementBase {
  type: "highlight";
  x: number;
  y: number;
  width: number;
  height: number;
  tint?: string;
}

export interface TableElement extends DrawElementBase {
  type: "table";
  x: number;
  y: number;
  colWidths: number[];
  rowHeight: number;
  rows: string[][];
  dir?: "rtl" | "ltr";
}

export interface SineWaveElement extends DrawElementBase {
  type: "sinewave";
  x: number;
  y: number;
  width: number;
  amplitude: number;
  cycles: number;
  phaseOffset?: number;
}

export type DrawElement =
  | HeadingElement
  | TextElement
  | FormulaElement
  | PathElement
  | RectElement
  | CircleElement
  | CoilElement
  | ResistorElement
  | HighlightElement
  | TableElement
  | SineWaveElement;

export interface SubtitleCue {
  start: number; // 0..1
  end: number;   // 0..1
  text: string;
}

export interface KeyFormulaCard {
  title: string;
  expression: string;
  note: string;
}

export interface WhiteboardScene {
  id: string;
  chapterId: LectureChapterId;
  chapterTitle: string;
  title: string;
  pdfPages: string;
  fallbackDurationSec: number;
  narrationText: string;
  subtitles: SubtitleCue[];
  keyFormulas: KeyFormulaCard[];
  elements: DrawElement[];
}

export interface ChapterMeta {
  id: LectureChapterId;
  label: string;
  shortLabel: string;
  pdfRange: string;
}
