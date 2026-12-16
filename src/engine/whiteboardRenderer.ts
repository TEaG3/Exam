import {
  CoilElement,
  DrawElement,
  MarkerColor,
  Point,
  RectElement,
  ResistorElement,
  SineWaveElement,
  WhiteboardScene,
} from "../types/whiteboard";

export const BOARD_WIDTH = 1600;
export const BOARD_HEIGHT = 900;

interface PenState {
  active: boolean;
  x: number;
  y: number;
  color: string;
  lifted: boolean;
  angleOffset: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function buildCoilPoints(el: CoilElement): Point[] {
  const dx = el.x2 - el.x1;
  const dy = el.y2 - el.y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy * (el.side ?? 1);
  const ny = ux * (el.side ?? 1);

  const pts: Point[] = [];
  const lead = Math.min(14, len * 0.08);
  pts.push({ x: el.x1, y: el.y1 });
  pts.push({ x: el.x1 + ux * lead, y: el.y1 + uy * lead });

  const bodyLen = len - 2 * lead;
  const steps = el.turns * 16;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const dist = lead + t * bodyLen;
    // Semi-circular / loop coil bumps
    const phase = t * el.turns * Math.PI;
    const bulge = Math.abs(Math.sin(phase)) * el.amplitude;
    pts.push({
      x: el.x1 + ux * dist + nx * bulge,
      y: el.y1 + uy * dist + ny * bulge,
    });
  }

  pts.push({ x: el.x2, y: el.y2 });
  return pts;
}

function buildResistorPoints(el: ResistorElement): Point[] {
  const dx = el.x2 - el.x1;
  const dy = el.y2 - el.y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  const peaks = el.peaks ?? 4;
  const amp = el.amplitude ?? 11;
  const lead = len * 0.16;
  const body = len - 2 * lead;

  const pts: Point[] = [
    { x: el.x1, y: el.y1 },
    { x: el.x1 + ux * lead, y: el.y1 + uy * lead },
  ];

  const zigCount = peaks * 2;
  for (let i = 0; i < zigCount; i++) {
    const dist = lead + ((i + 0.5) / zigCount) * body;
    const dir = i % 2 === 0 ? 1 : -1;
    pts.push({
      x: el.x1 + ux * dist + nx * amp * dir,
      y: el.y1 + uy * dist + ny * amp * dir,
    });
  }

  pts.push({ x: el.x1 + ux * (len - lead), y: el.y1 + uy * (len - lead) });
  pts.push({ x: el.x2, y: el.y2 });
  return pts;
}

function buildSineWavePoints(el: SineWaveElement): Point[] {
  const pts: Point[] = [];
  const samples = 64;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const angle = t * el.cycles * Math.PI * 2 + (el.phaseOffset ?? 0);
    pts.push({
      x: el.x + t * el.width,
      y: el.y - Math.sin(angle) * el.amplitude,
    });
  }
  return pts;
}

function buildRectPath(el: RectElement): Point[] {
  return [
    { x: el.x, y: el.y },
    { x: el.x + el.width, y: el.y },
    { x: el.x + el.width, y: el.y + el.height },
    { x: el.x, y: el.y + el.height },
    { x: el.x, y: el.y },
  ];
}

function samplePolyline(
  pts: Point[],
  progress: number
): { drawn: Point[]; tip: Point; angle: number } {
  if (pts.length === 0) {
    return { drawn: [], tip: { x: 0, y: 0 }, angle: 0 };
  }
  if (pts.length === 1) {
    return { drawn: [pts[0]], tip: pts[0], angle: 0 };
  }

  const segLengths: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLengths.push(d);
    totalLen += d;
  }

  if (totalLen === 0) {
    return { drawn: [pts[0]], tip: pts[0], angle: 0 };
  }

  const target = totalLen * clamp01(progress);
  const drawn: Point[] = [pts[0]];
  let acc = 0;

  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (acc + segLen <= target) {
      drawn.push(pts[i + 1]);
      acc += segLen;
    } else {
      const remain = target - acc;
      const ratio = segLen > 0 ? remain / segLen : 0;
      const tip = {
        x: lerp(pts[i].x, pts[i + 1].x, ratio),
        y: lerp(pts[i].y, pts[i + 1].y, ratio),
      };
      drawn.push(tip);
      const angle = Math.atan2(pts[i + 1].y - pts[i].y, pts[i + 1].x - pts[i].x);
      return { drawn, tip, angle };
    }
  }

  const last = pts[pts.length - 1];
  const prev = pts[pts.length - 2];
  return {
    drawn,
    tip: last,
    angle: Math.atan2(last.y - prev.y, last.x - prev.x),
  };
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  from: Point,
  to: Point,
  color: string,
  size = 12
): void {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(to.x, to.y);
  ctx.lineTo(
    to.x - size * Math.cos(angle - Math.PI / 6),
    to.y - size * Math.sin(angle - Math.PI / 6)
  );
  ctx.lineTo(
    to.x - size * Math.cos(angle + Math.PI / 6),
    to.y - size * Math.sin(angle + Math.PI / 6)
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawLivePulse(
  ctx: CanvasRenderingContext2D,
  pts: Point[],
  effect: "fluxPulse" | "currentPulse",
  timeSec: number,
  color: string
): void {
  if (pts.length < 2) return;
  const speed = effect === "fluxPulse" ? 0.35 : 0.55;
  const count = effect === "fluxPulse" ? 2 : 2;
  for (let k = 0; k < count; k++) {
    const phase = (timeSec * speed + k / count) % 1;
    const { tip } = samplePolyline(pts, phase);
    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, effect === "fluxPulse" ? 4.5 : 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, effect === "fluxPulse" ? 10 : 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function getElementAnchor(el: DrawElement): Point {
  switch (el.type) {
    case "heading":
    case "text":
      return { x: el.x, y: el.y };
    case "formula":
    case "rect":
    case "highlight":
    case "table":
      return { x: el.x, y: el.y };
    case "circle":
      return { x: el.cx + el.r, y: el.cy };
    case "coil":
    case "resistor":
      return { x: el.x1, y: el.y1 };
    case "path":
      return el.points[0] ?? { x: 800, y: 450 };
    case "sinewave":
      return { x: el.x, y: el.y };
  }
}

function drawWhiteboardBackground(
  ctx: CanvasRenderingContext2D,
  scene: WhiteboardScene
): void {
  // Crisp clean whiteboard background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);

  // Very subtle dry-erase board edge gradient
  const grad = ctx.createRadialGradient(
    BOARD_WIDTH / 2,
    BOARD_HEIGHT / 2,
    BOARD_WIDTH * 0.25,
    BOARD_WIDTH / 2,
    BOARD_HEIGHT / 2,
    BOARD_WIDTH * 0.72
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 0)");
  grad.addColorStop(1, "rgba(226, 232, 240, 0.35)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);

  // Faint dot-grid paper feel for engineering precision
  ctx.fillStyle = "rgba(148, 163, 184, 0.26)";
  for (let gx = 48; gx < BOARD_WIDTH - 24; gx += 40) {
    for (let gy = 48; gy < BOARD_HEIGHT - 24; gy += 40) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  // Subtle top accent hairline
  ctx.fillStyle = "rgba(2, 132, 199, 0.14)";
  ctx.fillRect(48, 36, BOARD_WIDTH - 96, 2);

  // Quiet bottom whiteboard footer
  ctx.save();
  ctx.font = '600 15px "Cairo", sans-serif';
  ctx.fillStyle = "rgba(100, 116, 139, 0.72)";
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.fillText(
    `جامعة المأمون · المكائن والمحولات (د. إحسان جبار) · ${scene.pdfPages}`,
    BOARD_WIDTH - 56,
    BOARD_HEIGHT - 22
  );
  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.font = '600 14px "IBM Plex Mono", monospace';
  ctx.fillText(scene.chapterTitle, 56, BOARD_HEIGHT - 22);
  ctx.restore();
}

function drawMarkerPen(
  ctx: CanvasRenderingContext2D,
  pen: PenState
): void {
  if (!pen.active) return;

  ctx.save();
  const liftOffset = pen.lifted ? -14 : 0;
  ctx.translate(pen.x, pen.y + liftOffset);

  // Shadow on board
  ctx.save();
  ctx.translate(pen.lifted ? 14 : 5, pen.lifted ? 18 : 6);
  ctx.rotate(-0.62 + pen.angleOffset * 0.2);
  ctx.fillStyle = pen.lifted ? "rgba(15, 23, 42, 0.12)" : "rgba(15, 23, 42, 0.20)";
  ctx.beginPath();
  ctx.roundRect(14, -9, 130, 18, 6);
  ctx.fill();
  ctx.restore();

  // Tilt marker naturally to the top-right/side so text remains visible
  ctx.rotate(-0.66 + pen.angleOffset);

  // Felt nib touching (0, 0)
  ctx.fillStyle = pen.color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(13, -4.5);
  ctx.lineTo(13, 4.5);
  ctx.closePath();
  ctx.fill();

  // Nib collar
  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.roundRect(12, -6.5, 16, 13, 2);
  ctx.fill();

  // Tapered cone
  ctx.fillStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.moveTo(28, -7);
  ctx.lineTo(48, -11);
  ctx.lineTo(48, 11);
  ctx.lineTo(28, 7);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Marker barrel
  const barrelGrad = ctx.createLinearGradient(0, -12, 0, 12);
  barrelGrad.addColorStop(0, "#ffffff");
  barrelGrad.addColorStop(0.55, "#f1f5f9");
  barrelGrad.addColorStop(1, "#cbd5e1");
  ctx.fillStyle = barrelGrad;
  ctx.beginPath();
  ctx.roundRect(48, -12, 132, 24, 5);
  ctx.fill();
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Ink color band & end cap
  ctx.fillStyle = pen.color;
  ctx.fillRect(62, -12, 18, 24);
  ctx.beginPath();
  ctx.roundRect(174, -12, 24, 24, [0, 7, 7, 0]);
  ctx.fill();

  // Minimalist sleek hand/fingers grip silhouette
  ctx.fillStyle = "rgba(253, 224, 198, 0.96)";
  ctx.strokeStyle = "rgba(180, 130, 95, 0.7)";
  ctx.lineWidth = 1.5;

  // Thumb & index finger gripping the marker
  ctx.beginPath();
  ctx.roundRect(54, -22, 46, 18, 9);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(72, 4, 52, 20, 10);
  ctx.fill();
  ctx.stroke();

  // Palm sleeve edge
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.roundRect(114, -26, 98, 56, 16);
  ctx.fill();

  ctx.restore();
}

export function renderWhiteboardFrame(
  ctx: CanvasRenderingContext2D,
  scene: WhiteboardScene,
  progress: number,
  timeSec: number
): void {
  const p = clamp01(progress);
  drawWhiteboardBackground(ctx, scene);

  let activePen: PenState | null = null;
  let lastCompletedElement: DrawElement | null = null;
  let nextUpcomingElement: DrawElement | null = null;

  for (const el of scene.elements) {
    if (p < el.startAt) {
      if (!nextUpcomingElement) {
        nextUpcomingElement = el;
      }
      continue;
    }

    const span = Math.max(0.001, el.endAt - el.startAt);
    const localU = clamp01((p - el.startAt) / span);
    const isDrawingNow = localU < 1 && p < 0.998;
    const color = (el.color ?? "#1e293b") as MarkerColor;

    if (localU >= 1) {
      lastCompletedElement = el;
    }

    switch (el.type) {
      case "highlight": {
        const w = el.width * easeOutCubic(localU);
        ctx.save();
        ctx.fillStyle = el.tint ?? "rgba(250, 204, 21, 0.25)";
        ctx.beginPath();
        ctx.roundRect(el.x, el.y, w, el.height, 8);
        ctx.fill();
        ctx.restore();
        if (isDrawingNow) {
          activePen = {
            active: true,
            x: el.x + w,
            y: el.y + el.height * 0.55,
            color: "#eab308",
            lifted: false,
            angleOffset: 0.04,
          };
        }
        break;
      }

      case "heading": {
        const fontSize = el.fontSize ?? 38;
        const textProgress = el.underline ? clamp01(localU / 0.78) : localU;
        const dir = el.dir ?? "rtl";
        const align = el.align ?? (dir === "rtl" ? "right" : "left");

        ctx.save();
        ctx.font = `800 ${fontSize}px "Readex Pro", "Cairo", sans-serif`;
        ctx.direction = dir;
        ctx.textAlign = align;
        ctx.textBaseline = "middle";
        const metrics = ctx.measureText(el.text);
        const textW = metrics.width + 16;

        const leftEdge =
          align === "right"
            ? el.x - textW
            : align === "center"
              ? el.x - textW / 2
              : el.x;
        const rightEdge = leftEdge + textW;
        const revealW = textW * textProgress;

        ctx.save();
        ctx.beginPath();
        if (dir === "rtl") {
          ctx.rect(rightEdge - revealW, el.y - fontSize, revealW + 8, fontSize * 2);
        } else {
          ctx.rect(leftEdge - 4, el.y - fontSize, revealW + 8, fontSize * 2);
        }
        ctx.clip();
        ctx.fillStyle = color;
        ctx.fillText(el.text, el.x, el.y);
        ctx.restore();

        if (el.underline && localU > 0.78) {
          const ulU = clamp01((localU - 0.78) / 0.22);
          const ulY = el.y + fontSize * 0.62;
          const startX = dir === "rtl" ? rightEdge - 6 : leftEdge;
          const endX = dir === "rtl" ? leftEdge + 6 : rightEdge - 6;
          const curX = lerp(startX, endX, ulU);

          ctx.strokeStyle = "#0369a1";
          ctx.lineWidth = 4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(startX, ulY);
          ctx.lineTo(curX, ulY + Math.sin(ulU * Math.PI * 2) * 1.5);
          ctx.stroke();

          if (isDrawingNow) {
            activePen = {
              active: true,
              x: curX,
              y: ulY,
              color: "#0369a1",
              lifted: false,
              angleOffset: 0,
            };
          }
        } else if (isDrawingNow) {
          const penX = dir === "rtl" ? rightEdge - revealW : leftEdge + revealW;
          const jitterY = Math.sin(textProgress * Math.max(8, el.text.length * 0.65) * Math.PI) * 8;
          activePen = {
            active: true,
            x: penX,
            y: el.y + jitterY,
            color,
            lifted: false,
            angleOffset: jitterY * 0.008,
          };
        }
        ctx.restore();
        break;
      }

      case "text": {
        const fontSize = el.fontSize ?? 22;
        const dir = el.dir ?? "rtl";
        const align = el.align ?? (dir === "rtl" ? "right" : "left");
        const weight = el.bold ? 700 : 600;
        const family = el.mono
          ? '"IBM Plex Mono", monospace'
          : '"Cairo", sans-serif';

        ctx.save();
        ctx.font = `${weight} ${fontSize}px ${family}`;
        ctx.direction = dir;
        ctx.textAlign = align;
        ctx.textBaseline = "middle";
        const metrics = ctx.measureText(el.text);
        const textW = Math.min(el.maxWidth ?? 1450, metrics.width + 16);

        const leftEdge =
          align === "right"
            ? el.x - textW
            : align === "center"
              ? el.x - textW / 2
              : el.x;
        const rightEdge = leftEdge + textW;
        const revealW = textW * localU;

        ctx.save();
        ctx.beginPath();
        if (dir === "rtl") {
          ctx.rect(rightEdge - revealW, el.y - fontSize, revealW + 8, fontSize * 2);
        } else {
          ctx.rect(leftEdge - 4, el.y - fontSize, revealW + 8, fontSize * 2);
        }
        ctx.clip();
        ctx.fillStyle = color;
        if (el.maxWidth) {
          ctx.fillText(el.text, el.x, el.y, el.maxWidth);
        } else {
          ctx.fillText(el.text, el.x, el.y);
        }
        ctx.restore();

        if (isDrawingNow) {
          const penX = dir === "rtl" ? rightEdge - revealW : leftEdge + revealW;
          const jitterY = Math.sin(localU * Math.max(8, el.text.length * 0.6) * Math.PI) * 6;
          activePen = {
            active: true,
            x: penX,
            y: el.y + jitterY,
            color,
            lifted: false,
            angleOffset: jitterY * 0.008,
          };
        }
        ctx.restore();
        break;
      }

      case "formula": {
        const boxP = clamp01(localU / 0.30);
        const textP = clamp01((localU - 0.30) / 0.70);

        ctx.save();
        if (boxP > 0.15) {
          ctx.fillStyle = el.fillTint ?? "rgba(2, 132, 199, 0.05)";
          ctx.globalAlpha = clamp01((boxP - 0.15) / 0.4);
          ctx.beginPath();
          ctx.roundRect(el.x, el.y, el.width, el.height, 10);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        const boxPts = [
          { x: el.x, y: el.y },
          { x: el.x + el.width, y: el.y },
          { x: el.x + el.width, y: el.y + el.height },
          { x: el.x, y: el.y + el.height },
          { x: el.x, y: el.y },
        ];
        const { drawn, tip } = samplePolyline(boxPts, boxP);
        if (drawn.length > 1) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.6;
          ctx.lineJoin = "round";
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(drawn[0].x, drawn[0].y);
          for (let i = 1; i < drawn.length; i++) {
            ctx.lineTo(drawn[i].x, drawn[i].y);
          }
          ctx.stroke();
        }

        if (localU <= 0.30 && isDrawingNow) {
          activePen = {
            active: true,
            x: tip.x,
            y: tip.y,
            color,
            lifted: false,
            angleOffset: 0,
          };
        }

        if (textP > 0) {
          const fSize = el.fontSize ?? 25;
          ctx.font = `700 ${fSize}px "IBM Plex Mono", monospace`;
          ctx.direction = "ltr";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const tw = Math.min(el.width - 28, ctx.measureText(el.formula).width + 16);
          const startX = el.x + el.width / 2 - tw / 2;
          const revealW = tw * textP;

          ctx.save();
          ctx.beginPath();
          ctx.rect(startX - 4, el.y + 4, revealW + 8, el.height - 8);
          ctx.clip();
          ctx.fillStyle = color;
          ctx.fillText(el.formula, el.x + el.width / 2, el.y + el.height / 2, el.width - 24);
          ctx.restore();

          if (localU > 0.30 && isDrawingNow) {
            const jitterY = Math.sin(textP * 18 * Math.PI) * 5;
            activePen = {
              active: true,
              x: startX + revealW,
              y: el.y + el.height / 2 + jitterY,
              color,
              lifted: false,
              angleOffset: jitterY * 0.008,
            };
          }
        }
        ctx.restore();
        break;
      }

      case "rect": {
        const pts = buildRectPath(el);
        const { drawn, tip } = samplePolyline(pts, localU);
        ctx.save();
        if (el.fill && localU > 0.25) {
          ctx.fillStyle = el.fill;
          ctx.globalAlpha = clamp01((localU - 0.25) / 0.5);
          ctx.beginPath();
          ctx.roundRect(el.x, el.y, el.width, el.height, 8);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        if (drawn.length > 1) {
          ctx.strokeStyle = color;
          ctx.lineWidth = el.strokeWidth ?? 2.6;
          ctx.lineJoin = "round";
          ctx.lineCap = "round";
          if (el.dashed) ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.moveTo(drawn[0].x, drawn[0].y);
          for (let i = 1; i < drawn.length; i++) {
            ctx.lineTo(drawn[i].x, drawn[i].y);
          }
          ctx.stroke();
        }
        ctx.restore();

        if (isDrawingNow) {
          activePen = {
            active: true,
            x: tip.x,
            y: tip.y,
            color,
            lifted: false,
            angleOffset: 0,
          };
        }
        break;
      }

      case "circle": {
        const sAng = el.startAngle ?? 0;
        const eAng = el.endAngle ?? Math.PI * 2;
        const curEnd = lerp(sAng, eAng, localU);

        ctx.save();
        if (el.fill && localU > 0.3) {
          ctx.fillStyle = el.fill;
          ctx.globalAlpha = clamp01((localU - 0.3) / 0.5);
          ctx.beginPath();
          ctx.arc(el.cx, el.cy, el.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = el.strokeWidth ?? 2.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(el.cx, el.cy, el.r, sAng, curEnd);
        ctx.stroke();
        ctx.restore();

        if (isDrawingNow) {
          activePen = {
            active: true,
            x: el.cx + Math.cos(curEnd) * el.r,
            y: el.cy + Math.sin(curEnd) * el.r,
            color,
            lifted: false,
            angleOffset: 0,
          };
        }
        break;
      }

      case "path":
      case "coil":
      case "resistor":
      case "sinewave": {
        const pts =
          el.type === "path"
            ? el.points
            : el.type === "coil"
              ? buildCoilPoints(el)
              : el.type === "resistor"
                ? buildResistorPoints(el)
                : buildSineWavePoints(el);

        const { drawn, tip } = samplePolyline(pts, localU);
        ctx.save();
        if (drawn.length > 1) {
          ctx.strokeStyle = color;
          ctx.lineWidth = el.strokeWidth ?? 3;
          ctx.lineJoin = "round";
          ctx.lineCap = "round";
          if (el.type === "path" && el.dashed) {
            ctx.setLineDash([10, 7]);
          }
          ctx.beginPath();
          ctx.moveTo(drawn[0].x, drawn[0].y);
          for (let i = 1; i < drawn.length; i++) {
            ctx.lineTo(drawn[i].x, drawn[i].y);
          }
          ctx.stroke();
        }

        if (el.type === "path" && el.arrowEnd && localU > 0.9 && pts.length >= 2) {
          drawArrowHead(ctx, pts[pts.length - 2], pts[pts.length - 1], color, 12);
        }
        if (el.type === "path" && el.arrowStart && localU > 0.15 && pts.length >= 2) {
          drawArrowHead(ctx, pts[1], pts[0], color, 12);
        }
        ctx.restore();

        if (localU >= 1 && el.liveEffect && el.liveEffect !== "none") {
          drawLivePulse(ctx, pts, el.liveEffect, timeSec, color);
        }

        if (isDrawingNow) {
          activePen = {
            active: true,
            x: tip.x,
            y: tip.y,
            color,
            lifted: false,
            angleOffset: 0,
          };
        }
        break;
      }

      case "table": {
        const totalW = el.colWidths.reduce((a, b) => a + b, 0);
        const totalH = el.rows.length * el.rowHeight;
        const gridP = clamp01(localU / 0.35);
        const cellP = clamp01((localU - 0.35) / 0.65);

        ctx.save();
        // Header row tint
        if (gridP > 0.2) {
          ctx.fillStyle = "rgba(2, 132, 199, 0.08)";
          ctx.globalAlpha = clamp01((gridP - 0.2) / 0.4);
          ctx.fillRect(el.x, el.y, totalW, el.rowHeight);
          ctx.globalAlpha = 1;
        }

        // Draw table border progressively
        const borderPts = [
          { x: el.x, y: el.y },
          { x: el.x + totalW, y: el.y },
          { x: el.x + totalW, y: el.y + totalH },
          { x: el.x, y: el.y + totalH },
          { x: el.x, y: el.y },
        ];
        const { drawn, tip } = samplePolyline(borderPts, gridP);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        if (drawn.length > 1) {
          ctx.beginPath();
          ctx.moveTo(drawn[0].x, drawn[0].y);
          for (let i = 1; i < drawn.length; i++) ctx.lineTo(drawn[i].x, drawn[i].y);
          ctx.stroke();
        }

        // Inner horizontal & vertical lines
        if (gridP > 0.35) {
          const innerP = clamp01((gridP - 0.35) / 0.65);
          ctx.strokeStyle = "rgba(100, 116, 139, 0.45)";
          ctx.lineWidth = 1.4;
          for (let r = 1; r < el.rows.length; r++) {
            const ry = el.y + r * el.rowHeight;
            ctx.beginPath();
            ctx.moveTo(el.x, ry);
            ctx.lineTo(el.x + totalW * innerP, ry);
            ctx.stroke();
          }
          let accX = el.x;
          for (let c = 0; c < el.colWidths.length - 1; c++) {
            accX += el.colWidths[c];
            ctx.beginPath();
            ctx.moveTo(accX, el.y);
            ctx.lineTo(accX, el.y + totalH * innerP);
            ctx.stroke();
          }
        }

        if (localU <= 0.35 && isDrawingNow) {
          activePen = {
            active: true,
            x: tip.x,
            y: tip.y,
            color,
            lifted: false,
            angleOffset: 0,
          };
        }

        // Populate cells sequentially
        const totalCells = el.rows.length * el.colWidths.length;
        const activeCellFloat = cellP * totalCells;
        for (let r = 0; r < el.rows.length; r++) {
          let cellX = el.x;
          for (let c = 0; c < el.colWidths.length; c++) {
            const idx = r * el.colWidths.length + c;
            const colW = el.colWidths[c];
            const cellU = clamp01(activeCellFloat - idx);
            if (cellU > 0) {
              const cellText = el.rows[r]?.[c] ?? "";
              ctx.save();
              ctx.beginPath();
              ctx.rect(cellX + 6, el.y + r * el.rowHeight, (colW - 12) * cellU, el.rowHeight);
              ctx.clip();
              ctx.font =
                r === 0
                  ? '700 18px "IBM Plex Mono", "Cairo", sans-serif'
                  : '600 17px "IBM Plex Mono", "Cairo", sans-serif';
              ctx.fillStyle = r === 0 ? color : "#1e293b";
              ctx.direction = el.dir ?? "ltr";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(
                cellText,
                cellX + colW / 2,
                el.y + r * el.rowHeight + el.rowHeight / 2,
                colW - 14
              );
              ctx.restore();

              if (cellU > 0 && cellU < 1 && isDrawingNow) {
                activePen = {
                  active: true,
                  x: cellX + 12 + (colW - 24) * cellU,
                  y: el.y + r * el.rowHeight + el.rowHeight / 2 + Math.sin(cellU * 14) * 4,
                  color: r === 0 ? color : "#1e293b",
                  lifted: false,
                  angleOffset: 0,
                };
              }
            }
            cellX += colW;
          }
        }
        ctx.restore();
        break;
      }
    }
  }

  // Smooth lifted pen glide if between elements
  if (!activePen && p > 0.01 && p < 0.99 && lastCompletedElement && nextUpcomingElement) {
    const fromPt = getElementAnchor(lastCompletedElement);
    const toPt = getElementAnchor(nextUpcomingElement);
    const gap = Math.max(0.001, nextUpcomingElement.startAt - lastCompletedElement.endAt);
    const t = clamp01((p - lastCompletedElement.endAt) / gap);
    const arcLift = Math.sin(t * Math.PI) * 28;
    activePen = {
      active: true,
      x: lerp(fromPt.x, toPt.x, easeOutCubic(t)),
      y: lerp(fromPt.y, toPt.y, easeOutCubic(t)) - arcLift,
      color: nextUpcomingElement.color ?? "#1e293b",
      lifted: true,
      angleOffset: 0.08,
    };
  }

  if (activePen) {
    drawMarkerPen(ctx, activePen);
  }
}
