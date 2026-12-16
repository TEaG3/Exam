import { ChapterMeta, WhiteboardScene } from "../types/whiteboard";

export const CHAPTERS: ChapterMeta[] = [
  { id: "cover", label: "الغلاف والمنهج", shortLabel: "الغلاف", pdfRange: "ص ١" },
  { id: "lecture-1", label: "المحاضرة ١: المبادئ الأساسية", shortLabel: "المحاضرة ١", pdfRange: "ص ٢–٧" },
  { id: "lecture-2", label: "المحاضرة ٢: المحولة المثالية", shortLabel: "المحاضرة ٢", pdfRange: "ص ٨–١٦" },
  { id: "lecture-3", label: "المحاضرة ٣: المحولة العملية", shortLabel: "المحاضرة ٣", pdfRange: "ص ١٧–٣٢" },
  { id: "lecture-4", label: "المحاضرة ٤: الدائرة القصيرة والمكافئة", shortLabel: "المحاضرة ٤", pdfRange: "ص ٣٣–٤٥" },
];

export const LECTURE_SCENES: WhiteboardScene[] = [
  // =========================================================================
  // SCENE 1: COVER & OVERVIEW (Page 1)
  // =========================================================================
  {
    id: "scene-1-cover",
    chapterId: "cover",
    chapterTitle: "الغلاف وخطة المادة",
    title: "المكائن والمحولات الكهربائية — نظرة شاملة",
    pdfPages: "صفحة ١",
    fallbackDurationSec: 22,
    narrationText:
      "أهلاً بكم طلاب المرحلة الثالثة في قسم هندسة تقنيات القدرة الكهربائية بجامعة المأمون. في هذه السلسلة المصورة على السبورة البيضاء، سنشرح مادة المكائن والمحولات الكهربائية للدكتور إحسان جبار، بدءاً من الصفحة الأولى وحتى نهاية المحاضرة الرابعة: المبادئ الأساسية وقانون فاراداي، ثم المحولة المثالية، فالمحولة العملية وفحص الدائرة المفتوحة، وأخيراً فحص الدائرة القصيرة والدائرة المكافئة.",
    subtitles: [
      { start: 0.0, end: 0.25, text: "أهلاً بكم في مادة المكائن والمحولات الكهربائية — جامعة المأمون (المرحلة الثالثة)." },
      { start: 0.25, end: 0.55, text: "سنغطي المنهج من الصفحة الأولى وحتى نهاية المحاضرة الرابعة بأسلوب السبورة البيضاء." },
      { start: 0.55, end: 1.0, text: "الموضوعات: قانون فاراداي وأجزاء الماكنة، المحولة المثالية، المحولة العملية، وفحص الدائرة القصيرة." },
    ],
    keyFormulas: [
      { title: "مبدأ العمل العام", expression: "Electrical ↔ Magnetic ↔ Mechanical", note: "تحويل الطاقة عبر الحث الكهرومغناطيسي" },
      { title: "نطاق الشرح", expression: "Page 1 → Lecture 4", note: "٤ محاضرات أساسية مع أمثلة محلولة" },
    ],
    elements: [
      { id: "s1-tag", type: "text", text: "جامعة المأمون · قسم هندسة تقنيات القدرة الكهربائية", x: 1520, y: 72, align: "right", dir: "rtl", fontSize: 22, color: "#0369a1", bold: true, startAt: 0.02, endAt: 0.12 },
      { id: "s1-h1", type: "heading", text: "المكائن والمحولات الكهربائية", x: 1520, y: 145, align: "right", dir: "rtl", fontSize: 48, color: "#1e293b", underline: true, startAt: 0.10, endAt: 0.24 },
      { id: "s1-sub", type: "text", text: "المرحلة الثالثة (الكورس الأول) — إعداد: د. إحسان جبار (٢٠٢٦–٢٠٢٧)", x: 1520, y: 215, align: "right", dir: "rtl", fontSize: 25, color: "#475569" as never, startAt: 0.22, endAt: 0.34 },

      // Roadmap boxes on left & center
      { id: "s1-b1", type: "rect", x: 1030, y: 290, width: 470, height: 115, fill: "rgba(2, 132, 199, 0.06)", color: "#0369a1", startAt: 0.34, endAt: 0.43 },
      { id: "s1-b1-t", type: "text", text: "١. المبادئ الأساسية والمكائن", x: 1475, y: 332, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#0369a1", startAt: 0.37, endAt: 0.45 },
      { id: "s1-b1-d", type: "text", text: "تصنيف المكائن، قانون فاراداي، الثغرة الهوائية", x: 1475, y: 375, align: "right", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.42, endAt: 0.49 },

      { id: "s1-b2", type: "rect", x: 520, y: 290, width: 470, height: 115, fill: "rgba(4, 120, 87, 0.06)", color: "#047857", startAt: 0.49, endAt: 0.58 },
      { id: "s1-b2-t", type: "text", text: "٢. المحولة المثالية (Ideal)", x: 965, y: 332, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#047857", startAt: 0.52, endAt: 0.60 },
      { id: "s1-b2-d", type: "text", text: "نسبة التحويل، الممانعة المنقولة، الأنواع", x: 965, y: 375, align: "right", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.57, endAt: 0.64 },

      { id: "s1-b3", type: "rect", x: 1030, y: 445, width: 470, height: 115, fill: "rgba(180, 83, 9, 0.06)", color: "#b45309", startAt: 0.64, endAt: 0.73 },
      { id: "s1-b3-t", type: "text", text: "٣. المحولة العملية (Practical)", x: 1475, y: 487, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#b45309", startAt: 0.67, endAt: 0.75 },
      { id: "s1-b3-d", type: "text", text: "المفاقيد، الكفاءة، تنظيم الجهد، فحص OC", x: 1475, y: 530, align: "right", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.72, endAt: 0.79 },

      { id: "s1-b4", type: "rect", x: 520, y: 445, width: 470, height: 115, fill: "rgba(190, 18, 60, 0.06)", color: "#be123c", startAt: 0.79, endAt: 0.88 },
      { id: "s1-b4-t", type: "text", text: "٤. المحاضرة الرابعة (SC & Eq. Circuit)", x: 965, y: 487, align: "right", dir: "rtl", fontSize: 24, bold: true, color: "#be123c", startAt: 0.82, endAt: 0.90 },
      { id: "s1-b4-d", type: "text", text: "فحص الدائرة القصيرة، الدائرة المكافئة، مسائل شاملة", x: 965, y: 530, align: "right", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.87, endAt: 0.94 },

      // Energy conversion sketch on far left
      { id: "s1-diag-box", type: "rect", x: 80, y: 290, width: 390, height: 270, fill: "rgba(15, 23, 42, 0.02)", color: "#1e293b", startAt: 0.45, endAt: 0.55 },
      { id: "s1-diag-t", type: "text", text: "مبدأ تحويل الطاقة", x: 275, y: 335, align: "center", dir: "rtl", fontSize: 23, bold: true, color: "#1e293b", startAt: 0.52, endAt: 0.60 },
      { id: "s1-e1", type: "formula", formula: "Electrical Energy", x: 115, y: 365, width: 320, height: 48, fontSize: 21, color: "#0369a1", startAt: 0.60, endAt: 0.68 },
      { id: "s1-a1", type: "path", points: [{ x: 275, y: 416 }, { x: 275, y: 446 }], arrowEnd: true, color: "#be123c", liveEffect: "fluxPulse", startAt: 0.68, endAt: 0.74 },
      { id: "s1-e2", type: "formula", formula: "Magnetic Field (Φ)", x: 115, y: 448, width: 320, height: 48, fontSize: 21, color: "#be123c", startAt: 0.74, endAt: 0.84 },
      { id: "s1-a2", type: "path", points: [{ x: 275, y: 499 }, { x: 275, y: 529 }], arrowEnd: true, color: "#047857", liveEffect: "currentPulse", startAt: 0.84, endAt: 0.90 },
      { id: "s1-e3", type: "text", text: "Mechanical / Transformed Output", x: 275, y: 548, align: "center", dir: "ltr", fontSize: 18, mono: true, bold: true, color: "#047857", startAt: 0.90, endAt: 0.98 },
      { id: "s1-hl", type: "highlight", x: 520, y: 445, width: 470, height: 115, tint: "rgba(250, 204, 21, 0.16)", startAt: 0.92, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 2: LECTURE 1 - INTRODUCTION & MACHINE CLASSIFICATION (PDF p.4)
  // =========================================================================
  {
    id: "scene-2-classification",
    chapterId: "lecture-1",
    chapterTitle: "المحاضرة الأولى: المبادئ الأساسية",
    title: "تصنيف المكائن الكهربائية (AC & DC Machines)",
    pdfPages: "صفحة ٤ (من الملزمة)",
    fallbackDurationSec: 25,
    narrationText:
      "نبدأ بالمحاضرة الأولى: المكائن الكهربائية هي أجهزة لتحويل الطاقة الكهروميكانيكية، وتعمل جميعها على مبدأ الحث الكهرومغناطيسي لفاراداي. تُقسم المكائن إلى قسمين رئيسيين: مكائن التيار المتناوب AC وتشمل المولدات والمحركات مثل المحرك التزامني والحثي بنوعيه القفص السنجابي والملفوف والمحولات بنوعيها الرافعة والخافضة للجهد. والقسم الثاني مكائن التيار المستمر DC وتشمل مولدات ومحركات التوازي والتوالي والمركبة.",
    subtitles: [
      { start: 0.0, end: 0.25, text: "المكائن الكهربائية تحول الطاقة الكهروميكانيكية اعتماداً على الحث الكهرومغناطيسي." },
      { start: 0.25, end: 0.65, text: "مكائن التيار المتناوب AC: مولدات، محركات (تزامنية وحثية: قفص سنجابي وحلقات انزلاق)، ومحولات." },
      { start: 0.65, end: 1.0, text: "مكائن التيار المستمر DC: مولدات ومحركات (توازي Shunt، توالي Series، ومركبة Compound)." },
    ],
    keyFormulas: [
      { title: "مكائن AC", expression: "Generators · Motors · Transformers", note: "Synchronous, Induction (Squirrel Cage / Slip Ring)" },
      { title: "مكائن DC", expression: "Shunt · Series · Compound", note: "Separately Excited & Self-Excited" },
    ],
    elements: [
      { id: "s2-l", type: "text", text: "Lecture 1 · Introduction (Page 1)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s2-h1", type: "heading", text: "١. تصنيف المكائن الكهربائية", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.16 },
      { id: "s2-def", type: "text", text: "أجهزة تحويل الطاقة الكهروميكانيكية — تعمل بمبدأ الحث الكهرومغناطيسي لفاراداي", x: 1520, y: 142, align: "right", dir: "rtl", fontSize: 24, color: "#0369a1", bold: true, startAt: 0.14, endAt: 0.24 },

      // Root node
      { id: "s2-root", type: "rect", x: 1250, y: 370, width: 255, height: 95, fill: "rgba(30, 41, 59, 0.06)", color: "#1e293b", startAt: 0.22, endAt: 0.29 },
      { id: "s2-root-t", type: "text", text: "Electrical Machines", x: 1377, y: 424, align: "center", dir: "ltr", fontSize: 21, bold: true, color: "#1e293b", startAt: 0.25, endAt: 0.31 },

      // Branch to AC and DC
      { id: "s2-br-ac", type: "path", points: [{ x: 1250, y: 418 }, { x: 1185, y: 418 }, { x: 1185, y: 270 }, { x: 1130, y: 270 }], arrowEnd: true, color: "#0369a1", startAt: 0.30, endAt: 0.37 },
      { id: "s2-br-dc", type: "path", points: [{ x: 1250, y: 418 }, { x: 1185, y: 418 }, { x: 1185, y: 660 }, { x: 1130, y: 660 }], arrowEnd: true, color: "#b45309", startAt: 0.62, endAt: 0.69 },

      // AC Machines Box
      { id: "s2-ac", type: "rect", x: 870, y: 225, width: 255, height: 90, fill: "rgba(2, 132, 199, 0.08)", color: "#0369a1", startAt: 0.36, endAt: 0.42 },
      { id: "s2-ac-t", type: "text", text: "AC Machines (متناوب)", x: 997, y: 277, align: "center", dir: "rtl", fontSize: 21, bold: true, color: "#0369a1", startAt: 0.38, endAt: 0.44 },

      // AC Sub-branches
      { id: "s2-ac-l1", type: "path", points: [{ x: 870, y: 270 }, { x: 810, y: 270 }, { x: 810, y: 190 }, { x: 755, y: 190 }], arrowEnd: true, color: "#0369a1", startAt: 0.44, endAt: 0.48 },
      { id: "s2-ac-l2", type: "path", points: [{ x: 870, y: 270 }, { x: 755, y: 270 }], arrowEnd: true, color: "#0369a1", startAt: 0.48, endAt: 0.52 },
      { id: "s2-ac-l3", type: "path", points: [{ x: 870, y: 270 }, { x: 810, y: 270 }, { x: 810, y: 445 }, { x: 755, y: 445 }], arrowEnd: true, color: "#047857", startAt: 0.54, endAt: 0.58 },

      { id: "s2-ac-g", type: "rect", x: 525, y: 162, width: 225, height: 56, color: "#0369a1", startAt: 0.46, endAt: 0.50 },
      { id: "s2-ac-gt", type: "text", text: "Generators (مولدات)", x: 637, y: 196, align: "center", dir: "rtl", fontSize: 18, bold: true, color: "#1e293b", startAt: 0.47, endAt: 0.51 },

      { id: "s2-ac-m", type: "rect", x: 525, y: 242, width: 225, height: 56, color: "#0369a1", startAt: 0.50, endAt: 0.54 },
      { id: "s2-ac-mt", type: "text", text: "Motors (محركات)", x: 637, y: 276, align: "center", dir: "rtl", fontSize: 18, bold: true, color: "#1e293b", startAt: 0.51, endAt: 0.55 },

      // AC Motor subtypes
      { id: "s2-acm-p", type: "path", points: [{ x: 525, y: 270 }, { x: 475, y: 270 }, { x: 475, y: 345 }, { x: 430, y: 345 }], arrowEnd: true, color: "#0369a1", startAt: 0.54, endAt: 0.58 },
      { id: "s2-acm-b", type: "rect", x: 80, y: 180, width: 345, height: 195, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.55, endAt: 0.61 },
      { id: "s2-acm-1", type: "text", text: "• Synchronous Motor", x: 100, y: 215, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.56, endAt: 0.60 },
      { id: "s2-acm-2", type: "text", text: "• Induction (Squirrel Cage / Slip Ring)", x: 100, y: 255, align: "left", dir: "ltr", fontSize: 16, mono: true, bold: true, color: "#0369a1", startAt: 0.58, endAt: 0.62 },
      { id: "s2-acm-3", type: "text", text: "• Single Phase Motors", x: 100, y: 295, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.60, endAt: 0.63 },
      { id: "s2-acm-4", type: "text", text: "• Linear Induction Motor", x: 100, y: 335, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.61, endAt: 0.65 },

      // Transformers Box
      { id: "s2-tr", type: "rect", x: 525, y: 415, width: 225, height: 60, fill: "rgba(4, 120, 87, 0.08)", color: "#047857", startAt: 0.56, endAt: 0.61 },
      { id: "s2-trt", type: "text", text: "Transformers (محولات)", x: 637, y: 452, align: "center", dir: "rtl", fontSize: 18, bold: true, color: "#047857", startAt: 0.58, endAt: 0.62 },
      { id: "s2-tr-p", type: "path", points: [{ x: 525, y: 445 }, { x: 430, y: 445 }], arrowEnd: true, color: "#047857", startAt: 0.60, endAt: 0.63 },
      { id: "s2-tr-b", type: "rect", x: 80, y: 405, width: 345, height: 85, fill: "rgba(4, 120, 87, 0.05)", color: "#047857", startAt: 0.61, endAt: 0.66 },
      { id: "s2-tr-1", type: "text", text: "• Step-up Transformer (رافعة)", x: 100, y: 438, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#047857", startAt: 0.62, endAt: 0.66 },
      { id: "s2-tr-2", type: "text", text: "• Step-down Transformer (خافضة)", x: 100, y: 470, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#047857", startAt: 0.64, endAt: 0.68 },

      // DC Machines Box
      { id: "s2-dc", type: "rect", x: 870, y: 615, width: 255, height: 90, fill: "rgba(180, 83, 9, 0.08)", color: "#b45309", startAt: 0.68, endAt: 0.74 },
      { id: "s2-dc-t", type: "text", text: "DC Machines (مستمر)", x: 997, y: 667, align: "center", dir: "rtl", fontSize: 21, bold: true, color: "#b45309", startAt: 0.70, endAt: 0.76 },

      { id: "s2-dc-l1", type: "path", points: [{ x: 870, y: 660 }, { x: 810, y: 660 }, { x: 810, y: 585 }, { x: 755, y: 585 }], arrowEnd: true, color: "#b45309", startAt: 0.75, endAt: 0.80 },
      { id: "s2-dc-l2", type: "path", points: [{ x: 870, y: 660 }, { x: 810, y: 660 }, { x: 810, y: 735 }, { x: 755, y: 735 }], arrowEnd: true, color: "#b45309", startAt: 0.82, endAt: 0.86 },

      { id: "s2-dc-g", type: "rect", x: 525, y: 555, width: 225, height: 56, color: "#b45309", startAt: 0.78, endAt: 0.82 },
      { id: "s2-dc-gt", type: "text", text: "DC Generators", x: 637, y: 589, align: "center", dir: "ltr", fontSize: 18, bold: true, color: "#1e293b", startAt: 0.79, endAt: 0.83 },
      { id: "s2-dc-glist", type: "text", text: "Shunt · Series · Separately · Self-Excited", x: 495, y: 589, align: "right", dir: "ltr", fontSize: 17, mono: true, color: "#b45309", startAt: 0.81, endAt: 0.89 },

      { id: "s2-dc-m", type: "rect", x: 525, y: 705, width: 225, height: 56, color: "#b45309", startAt: 0.86, endAt: 0.90 },
      { id: "s2-dc-mt", type: "text", text: "DC Motors", x: 637, y: 739, align: "center", dir: "ltr", fontSize: 18, bold: true, color: "#1e293b", startAt: 0.87, endAt: 0.91 },
      { id: "s2-dc-mlist", type: "text", text: "Shunt Motor · Series Motor · Compound", x: 495, y: 739, align: "right", dir: "ltr", fontSize: 17, mono: true, color: "#b45309", startAt: 0.89, endAt: 0.97 },
    ],
  },

  // =========================================================================
  // SCENE 3: FARADAY'S LAW, LENZ'S LAW & SOLVED EXAMPLE (PDF pp. 2–3)
  // =========================================================================
  {
    id: "scene-3-faraday",
    chapterId: "lecture-1",
    chapterTitle: "المحاضرة الأولى: المبادئ الأساسية",
    title: "قانون فاراداي وقانون لنز والفيض المغناطيسي",
    pdfPages: "صفحة ٢–٣",
    fallbackDurationSec: 28,
    narrationText:
      "اكتشف مايكل فاراداي بالتجربة أن القوة الدافعة الكهربائية المحتثة EMF تتناسب طردياً مع معدل تغير الفيض المغناطيسي بالنسبة للزمن: EMF يساوي سالب N في dΦ على dt، حيث N عدد اللفات، والإشارة السالبة تمثل قانون لنز الذي يعارض التغير المسبب له. أما الفيض المغناطيسي فيساوي B في A في كوساين الزاوية ثيتا. في المثال المحلول: ملف من ١٠٠ لفة مساحته ٠.٠١ متر مربع، يتغير المجال من ٠.٥ تسلا إلى صفر خلال ٠.٢ ثانية، فينتج تغير فيض سالب ٠.٠٠٥ ويبر، وقوة دافعة محتثة تساوي ٢.٥ فولت.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "قانون فاراداي: القوة الدافعة المحتثة EMF = -N dΦ/dt، والسالب يعبر عن قانون لنز." },
      { start: 0.35, end: 0.62, text: "الفيض المغناطيسي: Φ = B × A × cos(θ) ويُقاس بوحدة الويبر (Wb)." },
      { start: 0.62, end: 1.0, text: "المثال: N=100, A=0.01 m², ΔB=-0.5 T, Δt=0.2 s ⇒ EMF = 2.5 V." },
    ],
    keyFormulas: [
      { title: "قانون فاراداي", expression: "EMF = -N · (dΦ / dt)", note: "الإشارة السالبة تعبّر عن قانون لنز" },
      { title: "الفيض المغناطيسي", expression: "Φ = B × A × cos(θ)", note: "B بالتسلا (T)، A بالمتر المربع (m²)" },
      { title: "نتيجة المثال", expression: "EMF = -100 × (-0.005 / 0.2) = 2.5 V", note: "Φ₁ = 0.005 Wb → Φ₂ = 0 Wb" },
    ],
    elements: [
      { id: "s3-l", type: "text", text: "Lecture 1 · Faraday's Law (Pages 2–3)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s3-h1", type: "heading", text: "٢. قانون فاراداي والفيض المغناطيسي", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Left side: Figure 1 Coil + Magnet + Ammeter
      { id: "s3-fig-t", type: "text", text: "Figure 1: Faraday's Law Experiment", x: 410, y: 155, align: "center", dir: "ltr", fontSize: 21, bold: true, color: "#0369a1", startAt: 0.12, endAt: 0.18 },
      // Solenoid coil
      { id: "s3-coil", type: "coil", x1: 140, y1: 265, x2: 430, y2: 265, turns: 8, amplitude: 36, side: 1, color: "#b45309", startAt: 0.16, endAt: 0.28 },
      // Wires to Ammeter
      { id: "s3-w1", type: "path", points: [{ x: 140, y: 265 }, { x: 140, y: 385 }, { x: 255, y: 385 }], color: "#1e293b", startAt: 0.26, endAt: 0.31 },
      { id: "s3-w2", type: "path", points: [{ x: 430, y: 265 }, { x: 430, y: 385 }, { x: 315, y: 385 }], arrowStart: true, color: "#1e293b", liveEffect: "currentPulse", startAt: 0.28, endAt: 0.33 },
      { id: "s3-amm", type: "circle", cx: 285, cy: 385, r: 30, fill: "rgba(255,255,255,0.9)", color: "#0369a1", startAt: 0.31, endAt: 0.36 },
      { id: "s3-amm-a", type: "text", text: "A", x: 285, y: 393, align: "center", dir: "ltr", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.34, endAt: 0.37 },
      { id: "s3-amm-lbl", type: "text", text: "Ammeter (تيار محتث)", x: 285, y: 440, align: "center", dir: "rtl", fontSize: 18, color: "#1e293b", startAt: 0.35, endAt: 0.39 },

      // Bar Magnet N - S
      { id: "s3-mag-n", type: "rect", x: 515, y: 235, width: 110, height: 60, fill: "rgba(190, 18, 60, 0.14)", color: "#be123c", startAt: 0.22, endAt: 0.28 },
      { id: "s3-mag-s", type: "rect", x: 625, y: 235, width: 110, height: 60, fill: "rgba(2, 132, 199, 0.12)", color: "#0369a1", startAt: 0.27, endAt: 0.32 },
      { id: "s3-n-lbl", type: "text", text: "N", x: 570, y: 274, align: "center", dir: "ltr", fontSize: 26, bold: true, color: "#be123c", startAt: 0.29, endAt: 0.33 },
      { id: "s3-s-lbl", type: "text", text: "S", x: 680, y: 274, align: "center", dir: "ltr", fontSize: 26, bold: true, color: "#0369a1", startAt: 0.31, endAt: 0.35 },
      // Magnetic flux lines entering coil
      { id: "s3-fl1", type: "path", points: [{ x: 515, y: 248 }, { x: 400, y: 248 }], dashed: true, arrowEnd: true, color: "#047857", liveEffect: "fluxPulse", startAt: 0.33, endAt: 0.38 },
      { id: "s3-fl2", type: "path", points: [{ x: 515, y: 265 }, { x: 380, y: 265 }], dashed: true, arrowEnd: true, color: "#047857", liveEffect: "fluxPulse", startAt: 0.35, endAt: 0.40 },
      { id: "s3-fl3", type: "path", points: [{ x: 515, y: 282 }, { x: 400, y: 282 }], dashed: true, arrowEnd: true, color: "#047857", liveEffect: "fluxPulse", startAt: 0.37, endAt: 0.42 },

      // Right side: Equations
      { id: "s3-f1", type: "formula", formula: "EMF = -N · (dΦ / dt)   [Volts]", x: 860, y: 175, width: 650, height: 74, fontSize: 28, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.06)", startAt: 0.20, endAt: 0.34 },
      { id: "s3-t1", type: "text", text: "• الإشارة السالبة (-) تمثل قانون لنز (Lenz's Law): تعارض تغير الفيض", x: 1510, y: 285, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.32, endAt: 0.43 },
      { id: "s3-t2", type: "text", text: "• N: عدد اللفات   |   dΦ/dt: معدل تغير الفيض المغناطيسي زمنياً", x: 1510, y: 325, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.40, endAt: 0.49 },

      { id: "s3-f2", type: "formula", formula: "Φ = B × A × cos(θ)   [Wb]", x: 860, y: 365, width: 650, height: 70, fontSize: 27, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.06)", startAt: 0.46, endAt: 0.56 },

      // Solved Example Box spanning bottom
      { id: "s3-ex-box", type: "rect", x: 80, y: 485, width: 1435, height: 325, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.56, endAt: 0.65 },
      { id: "s3-ex-h", type: "text", text: "مثال محلول (صفحة ٢): ملف من ١٠٠ لفة، مساحته A = 0.01 m²، يتغير المجال ΔB من 0.5 T إلى 0 T خلال Δt = 0.2 s", x: 1490, y: 530, align: "right", dir: "rtl", fontSize: 24, bold: true, color: "#047857", startAt: 0.60, endAt: 0.71 },
      { id: "s3-ex-1", type: "text", text: "1) Initial flux:   Φ₁ = B₁ × A = 0.5 × 0.01 = 0.005 Wb", x: 120, y: 585, align: "left", dir: "ltr", fontSize: 23, mono: true, color: "#1e293b", startAt: 0.70, endAt: 0.77 },
      { id: "s3-ex-2", type: "text", text: "2) Final flux:     Φ₂ = B₂ × A = 0 × 0.01 = 0 Wb", x: 120, y: 632, align: "left", dir: "ltr", fontSize: 23, mono: true, color: "#1e293b", startAt: 0.76, endAt: 0.82 },
      { id: "s3-ex-3", type: "text", text: "3) Change in flux: ΔΦ = Φ₂ - Φ₁ = -0.005 Wb", x: 120, y: 679, align: "left", dir: "ltr", fontSize: 23, mono: true, color: "#0369a1", startAt: 0.81, endAt: 0.88 },
      { id: "s3-ex-4", type: "text", text: "4) Induced EMF = -N × (ΔΦ / Δt) = -100 × (-0.005 / 0.2) = 2.5 V", x: 120, y: 736, align: "left", dir: "ltr", fontSize: 25, mono: true, bold: true, color: "#be123c", startAt: 0.87, endAt: 0.96 },
      { id: "s3-ex-hl", type: "highlight", x: 110, y: 708, width: 960, height: 42, tint: "rgba(250, 204, 21, 0.28)", startAt: 0.93, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 4: MAIN CONSTRUCTIONAL PARTS & AIR GAP RELUCTANCE (PDF pp. 5–6)
  // =========================================================================
  {
    id: "scene-4-construction",
    chapterId: "lecture-1",
    chapterTitle: "المحاضرة الأولى: المبادئ الأساسية",
    title: "الأجزاء الإنشائية للمكائن والثغرة الهوائية",
    pdfPages: "صفحة ٥–٦",
    fallbackDurationSec: 26,
    narrationText:
      "تتكون الماكنة الكهربائية من ثلاثة أجزاء إنشائية رئيسية: أولاً العضو الثابت Stator، وهو مصنوع من شرائح فولاذ السيليكون المعزولة لتقليل مفاقيد التيارات الدوامة ويحتوي شقوقاً للملفات. ثانياً العضو الدوار Rotor، ويركب على المحور عبر المحامل Bearings ويحمل الموصلات. ثالثاً الثغرة الهوائية Air Gap بينهما، وهي التي تحدد الاقتران والممانعة المغناطيسية R التي تساوي طول الثغرة L مقسوماً على نفاذية الفراغ μ₀ في المساحة A. وفي المثال المحلول لطول ثغرة ٠.٨ مليمتر ومساحة ٠.٠٩٤٢ متر مربع، نحصل على ممانعة ٦.٧٦ في ١٠ أس ٦ أمبير لفة لكل ويبر.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "العضو الثابت Stator: شرائح فولاذ سيليكوني لتقليل Eddy Current Losses وحمل الملفات." },
      { start: 0.35, end: 0.65, text: "العضو الدوار Rotor والثغرة الهوائية Air Gap التي تحدد الممانعة المغناطيسية R = L / (μ₀ A)." },
      { start: 0.65, end: 1.0, text: "المثال: L = 0.8 mm و A = 0.0942 m² ⇐ R_gap = 6.76 × 10⁶ A·t/Wb." },
    ],
    keyFormulas: [
      { title: "ممانعة الثغرة الهوائية", expression: "R = L / (μ₀ × A)", note: "μ₀ = 4π × 10⁻⁷ H/m" },
      { title: "المجال في الثغرة", expression: "B = μ₀ × H   |   H = B / μ₀", note: "H شدة المجال (A/m)، B كثافة الفيض (T)" },
      { title: "نتيجة المثال", expression: "R_gap = 6.76 × 10⁶ A·t/Wb", note: "L = 0.8 × 10⁻³ m, A = 0.0942 m²" },
    ],
    elements: [
      { id: "s4-l", type: "text", text: "Lecture 1 · Construction & Air Gap (Pages 4–5)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s4-h1", type: "heading", text: "٣. الأجزاء الإنشائية والثغرة الهوائية", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Left Cross-Section Diagram (Stator + Air Gap + Rotor)
      { id: "s4-d-title", type: "text", text: "Figure 2: Machine Cross-Section", x: 350, y: 155, align: "center", dir: "ltr", fontSize: 21, bold: true, color: "#0369a1", startAt: 0.12, endAt: 0.18 },
      { id: "s4-stator-out", type: "circle", cx: 350, cy: 385, r: 190, fill: "rgba(2, 132, 199, 0.06)", color: "#0369a1", startAt: 0.16, endAt: 0.25 },
      { id: "s4-stator-in", type: "circle", cx: 350, cy: 385, r: 132, fill: "#ffffff", color: "#0369a1", startAt: 0.23, endAt: 0.31 },
      { id: "s4-rotor", type: "circle", cx: 350, cy: 385, r: 102, fill: "rgba(180, 83, 9, 0.12)", color: "#b45309", startAt: 0.30, endAt: 0.38 },
      { id: "s4-shaft", type: "circle", cx: 350, cy: 385, r: 28, fill: "rgba(30, 41, 59, 0.18)", color: "#1e293b", startAt: 0.36, endAt: 0.42 },

      // Stator winding dots & labels
      { id: "s4-p-stator", type: "path", points: [{ x: 515, y: 280 }, { x: 615, y: 225 }], arrowStart: true, color: "#0369a1", startAt: 0.38, endAt: 0.43 },
      { id: "s4-lbl-stator", type: "text", text: "Stator (الثابت)", x: 625, y: 222, align: "left", dir: "ltr", fontSize: 19, bold: true, color: "#0369a1", startAt: 0.40, endAt: 0.45 },

      { id: "s4-p-gap", type: "path", points: [{ x: 468, y: 385 }, { x: 615, y: 385 }], arrowStart: true, color: "#be123c", startAt: 0.44, endAt: 0.49 },
      { id: "s4-lbl-gap", type: "text", text: "Air Gap (g)", x: 625, y: 392, align: "left", dir: "ltr", fontSize: 19, bold: true, color: "#be123c", startAt: 0.46, endAt: 0.51 },

      { id: "s4-p-rotor", type: "path", points: [{ x: 415, y: 465 }, { x: 615, y: 525 }], arrowStart: true, color: "#b45309", startAt: 0.50, endAt: 0.55 },
      { id: "s4-lbl-rotor", type: "text", text: "Rotor (الدوار)", x: 625, y: 532, align: "left", dir: "ltr", fontSize: 19, bold: true, color: "#b45309", startAt: 0.52, endAt: 0.57 },

      // Right Column: Parts + Equations
      { id: "s4-t1", type: "text", text: "١. العضو الثابت (Stator): شرائح فولاذ سيليكوني لتقليل التيارات الدوامة", x: 1510, y: 195, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.16, endAt: 0.28 },
      { id: "s4-t2", type: "text", text: "٢. العضو الدوار (Rotor): مثبت على المحور بالمحامل ويحمل الملفات", x: 1510, y: 245, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#b45309", startAt: 0.28, endAt: 0.40 },
      { id: "s4-t3", type: "text", text: "٣. الثغرة الهوائية (Air Gap): تحدد الاقتران والممانعة المغناطيسية", x: 1510, y: 295, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#be123c", startAt: 0.40, endAt: 0.52 },

      { id: "s4-f1", type: "formula", formula: "R = L / (μ₀ × A)     [A·t/Wb]", x: 820, y: 345, width: 690, height: 68, fontSize: 26, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.06)", startAt: 0.52, endAt: 0.63 },
      { id: "s4-f2", type: "formula", formula: "μ₀ = 4π × 10⁻⁷ H/m    |    B = μ₀ × H", x: 820, y: 432, width: 690, height: 64, fontSize: 23, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.05)", startAt: 0.62, endAt: 0.72 },

      // Example Box
      { id: "s4-ex-box", type: "rect", x: 80, y: 610, width: 1435, height: 205, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.70, endAt: 0.78 },
      { id: "s4-ex-h", type: "text", text: "مثال (صفحة ٦): أوجد ممانعة الثغرة الهوائية إذا كان طولها L = 0.8 mm ومساحتها A = 0.0942 m²", x: 1490, y: 655, align: "right", dir: "rtl", fontSize: 24, bold: true, color: "#047857", startAt: 0.74, endAt: 0.84 },
      { id: "s4-ex-s1", type: "text", text: "R_gap = (0.8 × 10⁻³) / (4π × 10⁻⁷ × 0.0942)", x: 120, y: 715, align: "left", dir: "ltr", fontSize: 24, mono: true, color: "#1e293b", startAt: 0.83, endAt: 0.91 },
      { id: "s4-ex-s2", type: "text", text: "R_gap = 6.76 × 10⁶ A·t/Wb", x: 120, y: 768, align: "left", dir: "ltr", fontSize: 27, mono: true, bold: true, color: "#be123c", startAt: 0.90, endAt: 0.97 },
      { id: "s4-hl", type: "highlight", x: 112, y: 740, width: 460, height: 42, tint: "rgba(250, 204, 21, 0.28)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 5: AUXILIARY COMPONENTS & ENERGY CONVERSION EQUATION (PDF p.7)
  // =========================================================================
  {
    id: "scene-5-energy-eq",
    chapterId: "lecture-1",
    chapterTitle: "المحاضرة الأولى: المبادئ الأساسية",
    title: "الأجزاء المساعدة ومعادلة تحويل الطاقة",
    pdfPages: "صفحة ٧ (نهاية المحاضرة ١)",
    fallbackDurationSec: 22,
    narrationText:
      "نختتم المحاضرة الأولى بالأجزاء المساعدة: الملفات من النحاس أو الألمنيوم، المبدل Commutator في مكائن التيار المستمر لتحويل الجهد المتناوب المحتث إلى مستمر، وحلقات الانزلاق Slip Rings في مكائن التيار المتناوب، إضافة للمحامل ونظام التبريد. أما معادلة تحويل الطاقة فتُعطي العزم الكهرومغناطيسي Te ويساوي قدرة الثغرة الهوائية P_gap مقسومة على السرعة الزاوية الميكانيكية ω_m، بينما تساوي قدرة الثغرة ٣ في E في I في كوساين زاوية عامل القدرة.",
    subtitles: [
      { start: 0.0, end: 0.5, text: "الأجزاء المساعدة: المبدل Commutator (DC) وحلقات الانزلاق Slip Rings (AC) والمحامل والتبريد." },
      { start: 0.5, end: 1.0, text: "العزم الكهرومغناطيسي: T_e = P_gap / ω_m  وقدرة الثغرة: P_gap = 3 × E × I × cos(φ)." },
    ],
    keyFormulas: [
      { title: "العزم الكهرومغناطيسي", expression: "T_e = P_gap / ω_m   [N·m]", note: "ω_m السرعة الزاوية الميكانيكية (rad/s)" },
      { title: "قدرة الثغرة الهوائية", expression: "P_gap = 3 × E × I × cos(φ)   [W]", note: "φ زاوية عامل القدرة" },
    ],
    elements: [
      { id: "s5-l", type: "text", text: "Lecture 1 · Auxiliary & Torque (Page 6)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s5-h1", type: "heading", text: "٤. الأجزاء المساعدة ومعادلة تحويل الطاقة", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.16 },

      // Right Column: Auxiliary components
      { id: "s5-box1", type: "rect", x: 820, y: 175, width: 700, height: 470, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.14, endAt: 0.24 },
      { id: "s5-b1h", type: "text", text: "الأجزاء المساعدة في المكائن الكهربائية:", x: 1495, y: 225, align: "right", dir: "rtl", fontSize: 26, bold: true, color: "#0369a1", startAt: 0.18, endAt: 0.26 },
      { id: "s5-p1", type: "text", text: "• الملفات (Windings): موصلات من النحاس أو الألمنيوم", x: 1495, y: 290, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.25, endAt: 0.33 },
      { id: "s5-p2", type: "text", text: "• المبدل (Commutator - DC): يحول EMF المتناوبة إلى تيار مستمر", x: 1495, y: 355, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#be123c", startAt: 0.32, endAt: 0.42 },
      { id: "s5-p3", type: "text", text: "• حلقات الانزلاق (Slip Rings - AC): توصيل خارجي لملفات الدوار", x: 1495, y: 420, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#047857", startAt: 0.40, endAt: 0.49 },
      { id: "s5-p4", type: "text", text: "• المحامل (Bearings): إسناد المحور لدوران سلس", x: 1495, y: 485, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.47, endAt: 0.54 },
      { id: "s5-p5", type: "text", text: "• نظام التبريد (Cooling): مراوح ومجاري لتبديد الحرارة", x: 1495, y: 550, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.52, endAt: 0.59 },

      // Left Column: Energy Conversion Formulas
      { id: "s5-eq-h", type: "text", text: "معادلات تحويل الطاقة والعزم", x: 420, y: 215, align: "center", dir: "rtl", fontSize: 28, bold: true, color: "#1e293b", startAt: 0.56, endAt: 0.64 },
      { id: "s5-f1", type: "formula", formula: "T_e = P_gap / ω_m   [N·m]", x: 90, y: 265, width: 670, height: 95, fontSize: 30, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.06)", startAt: 0.62, endAt: 0.74 },
      { id: "s5-f1d", type: "text", text: "T_e: العزم الكهرومغناطيسي   |   ω_m: السرعة الزاوية (rad/s)", x: 425, y: 400, align: "center", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.72, endAt: 0.80 },

      { id: "s5-f2", type: "formula", formula: "P_gap = 3 × E × I × cos(φ)   [Watts]", x: 90, y: 455, width: 670, height: 95, fontSize: 28, color: "#047857", fillTint: "rgba(4, 120, 87, 0.06)", startAt: 0.79, endAt: 0.90 },
      { id: "s5-f2d", type: "text", text: "E: الجهد المحتث   |   I: التيار   |   cos(φ): عامل القدرة", x: 425, y: 590, align: "center", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.88, endAt: 0.96 },
      { id: "s5-hl", type: "highlight", x: 90, y: 265, width: 670, height: 95, tint: "rgba(250, 204, 21, 0.16)", startAt: 0.94, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 6: LECTURE 2 - THE IDEAL TRANSFORMER & ASSUMPTIONS (PDF pp. 8–9)
  // =========================================================================
  {
    id: "scene-6-ideal-intro",
    chapterId: "lecture-2",
    chapterTitle: "المحاضرة الثانية: المحولة المثالية",
    title: "مبدأ عمل المحولة المثالية وافتراضاتها",
    pdfPages: "صفحة ٨–٩",
    fallbackDurationSec: 25,
    narrationText:
      "ننتقل إلى المحاضرة الثانية: المحولة المثالية. المحولة جهاز كهرومغناطيسي ساكن ينقل الطاقة الكهربائية بين دائرتين عبر الحث المتبادل باستخدام فيض مغناطيسي متناوب في القلب الحديدي. تتكون من ملف ابتدائي N1 متصل بالمصدر وملف ثانوي N2 متصل بالحمل. ولكي تكون المحولة مثالية نفترض خمسة شروط: مقاومة الملفات تساوي صفراً، لا يوجد فيض تسرب، نفاذية القلب لا نهائية، مفاقيد القلب تساوي صفراً، والاقتران تام حيث k يساوي واحد.",
    subtitles: [
      { start: 0.0, end: 0.4, text: "المحولة جهاز ساكن ينقل الطاقة بالحث المتبادل عبر ملف ابتدائي N₁ وملف ثانوي N₂ وقلب حديدي." },
      { start: 0.4, end: 1.0, text: "افتراضات المحولة المثالية: R₁=R₂=0، عدم وجود فيض تسرب، نفاذية لا نهائية، انعدام المفاقيد، و k=1." },
    ],
    keyFormulas: [
      { title: "مقاومة الملفات", expression: "R₁ = R₂ = 0 Ω", note: "لا توجد مفاقيد نحاسية في المثالية" },
      { title: "معامل الاقتران", expression: "k = 1   (Zero Leakage Flux)", note: "كل الفيض يربط الملفين تماماً" },
    ],
    elements: [
      { id: "s6-l", type: "text", text: "Lecture 2 · The Ideal Transformer (Pages 1–2)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s6-h1", type: "heading", text: "٥. المحولة المثالية: المبدأ والافتراضات", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.15 },

      // Left Schematic: Iron Core + Primary + Secondary + Flux
      { id: "s6-core-out", type: "rect", x: 190, y: 200, width: 420, height: 320, fill: "rgba(100, 116, 139, 0.12)", color: "#1e293b", startAt: 0.14, endAt: 0.24 },
      { id: "s6-core-in", type: "rect", x: 265, y: 265, width: 270, height: 190, fill: "#ffffff", color: "#1e293b", startAt: 0.22, endAt: 0.29 },
      // Primary coil on left limb
      { id: "s6-c1", type: "coil", x1: 190, y1: 270, x2: 190, y2: 450, turns: 6, amplitude: 26, side: -1, color: "#0369a1", startAt: 0.28, endAt: 0.36 },
      { id: "s6-w1a", type: "path", points: [{ x: 190, y: 270 }, { x: 95, y: 270 }], arrowStart: true, color: "#0369a1", liveEffect: "currentPulse", startAt: 0.34, endAt: 0.38 },
      { id: "s6-w1b", type: "path", points: [{ x: 190, y: 450 }, { x: 95, y: 450 }], color: "#0369a1", startAt: 0.36, endAt: 0.39 },
      { id: "s6-v1", type: "text", text: "V₁ (N₁)", x: 105, y: 365, align: "center", dir: "ltr", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.37, endAt: 0.42 },

      // Secondary coil on right limb
      { id: "s6-c2", type: "coil", x1: 610, y1: 270, x2: 610, y2: 450, turns: 5, amplitude: 26, side: 1, color: "#be123c", startAt: 0.38, endAt: 0.46 },
      { id: "s6-w2a", type: "path", points: [{ x: 610, y: 270 }, { x: 715, y: 270 }], arrowEnd: true, color: "#be123c", liveEffect: "currentPulse", startAt: 0.44, endAt: 0.48 },
      { id: "s6-w2b", type: "path", points: [{ x: 610, y: 450 }, { x: 715, y: 450 }], color: "#be123c", startAt: 0.46, endAt: 0.49 },
      { id: "s6-v2", type: "text", text: "V₂ (N₂)", x: 705, y: 365, align: "center", dir: "ltr", fontSize: 22, bold: true, color: "#be123c", startAt: 0.47, endAt: 0.52 },

      // Flux loop inside core
      { id: "s6-flux", type: "path", points: [{ x: 228, y: 360 }, { x: 228, y: 232 }, { x: 572, y: 232 }, { x: 572, y: 488 }, { x: 228, y: 488 }, { x: 228, y: 380 }], dashed: true, arrowEnd: true, color: "#047857", liveEffect: "fluxPulse", startAt: 0.48, endAt: 0.58 },
      { id: "s6-flbl", type: "text", text: "Φ (Mutual Flux)", x: 400, y: 560, align: "center", dir: "ltr", fontSize: 21, bold: true, color: "#047857", startAt: 0.54, endAt: 0.60 },

      // Right Column: 5 Assumptions
      { id: "s6-ah", type: "text", text: "الافتراضات الخمسة للمحولة المثالية (Ideal):", x: 1510, y: 205, align: "right", dir: "rtl", fontSize: 26, bold: true, color: "#0369a1", startAt: 0.56, endAt: 0.64 },
      { id: "s6-a1", type: "text", text: "١. مقاومة الملفات صفرية:  R₁ = R₂ = 0", x: 1510, y: 270, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.62, endAt: 0.69 },
      { id: "s6-a2", type: "text", text: "٢. انعدام فيض التسرب (Zero Leakage Flux)", x: 1510, y: 335, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.68, endAt: 0.75 },
      { id: "s6-a3", type: "text", text: "٣. نفاذية قلب لا نهائية (μ = ∞) ← لا حاجة لتيار تمغنط", x: 1510, y: 400, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.74, endAt: 0.82 },
      { id: "s6-a4", type: "text", text: "٤. انعدام مفاقيد القلب (لا هسترة ولا تيارات دوامة)", x: 1510, y: 465, align: "right", dir: "rtl", fontSize: 22, color: "#1e293b", startAt: 0.81, endAt: 0.89 },
      { id: "s6-a5", type: "text", text: "٥. اقتران مغناطيسي تام:  k = 1", x: 1510, y: 530, align: "right", dir: "rtl", fontSize: 23, bold: true, color: "#be123c", startAt: 0.88, endAt: 0.96 },
      { id: "s6-hl", type: "highlight", x: 1090, y: 500, width: 425, height: 42, tint: "rgba(250, 204, 21, 0.25)", startAt: 0.94, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 7: MATHEMATICAL ANALYSIS & TRANSFORMATION RATIOS (PDF pp. 11–12)
  // =========================================================================
  {
    id: "scene-7-ratios",
    chapterId: "lecture-2",
    chapterTitle: "المحاضرة الثانية: المحولة المثالية",
    title: "التحليل الرياضي: نسب تحويل الجهد والتيار والممانعة",
    pdfPages: "صفحة ١١–١٢",
    fallbackDurationSec: 25,
    narrationText:
      "من قانون فاراداي يكون الجهد المحتث في الابتدائي e1 يساوي سالب N1 في dΦ على dt، وفي الثانوي e2 يساوي سالب N2 في dΦ على dt. وبقسمة المعادلتين نحصل على نسبة التحويل a: V1 على V2 يساوي N1 على N2 يساوي a. وبما أن القدرة الداخلة تساوي القدرة الخارجة في المحولة المثالية، أي V1 I1 يساوي V2 I2، تكون نسبة التيار عكس نسبة الجهد: I1 على I2 يساوي واحد على a. أما الممانعة المنقولة من الثانوي إلى الابتدائي فتساوي مربع نسبة التحويل مضروباً في ممانعة الحمل: Z1 يساوي a تربيع في Z2.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "نسبة تحويل الجهد: V₁ / V₂ = N₁ / N₂ = a (نسبة اللفات)." },
      { start: 0.35, end: 0.70, text: "حفظ الطاقة V₁I₁ = V₂I₂ يعطي نسبة التيار: I₁ / I₂ = V₂ / V₁ = 1 / a." },
      { start: 0.70, end: 1.0, text: "نقل الممانعة إلى الابتدائي: Z₁ = a² × Z₂." },
    ],
    keyFormulas: [
      { title: "نسبة الجهد", expression: "V₁ / V₂ = N₁ / N₂ = a", note: "نسبة التحويل (Turns Ratio)" },
      { title: "نسبة التيار", expression: "I₁ / I₂ = N₂ / N₁ = 1 / a", note: "عكس نسبة الجهد لحفظ الطاقة" },
      { title: "الممانعة المنقولة", expression: "Z₁ = a² × Z₂", note: "الممانعة المنظورة من جهة الابتدائي" },
    ],
    elements: [
      { id: "s7-l", type: "text", text: "Lecture 2 · Transformation Ratios (Pages 3–4)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s7-h1", type: "heading", text: "٦. التحليل الرياضي ونسب التحويل", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.15 },

      // Card 1: Voltage ratio
      { id: "s7-c1-t", type: "text", text: "أولاً: نسبة تحويل الجهد (Voltage Transformation Ratio)", x: 1510, y: 185, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#0369a1", startAt: 0.14, endAt: 0.24 },
      { id: "s7-c1-e1", type: "text", text: "e₁ = -N₁ (dφ/dt)     &     e₂ = -N₂ (dφ/dt)", x: 920, y: 235, align: "left", dir: "ltr", fontSize: 23, mono: true, color: "#1e293b", startAt: 0.22, endAt: 0.32 },
      { id: "s7-f1", type: "formula", formula: "V₁ / V₂ = N₁ / N₂ = a", x: 920, y: 265, width: 580, height: 76, fontSize: 30, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.07)", startAt: 0.30, endAt: 0.42 },

      // Card 2: Current ratio
      { id: "s7-c2-t", type: "text", text: "ثانياً: نسبة تحويل التيار (من حفظ الطاقة: Pin = Pout)", x: 1510, y: 400, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#047857", startAt: 0.42, endAt: 0.52 },
      { id: "s7-c2-e1", type: "text", text: "V₁ · I₁ = V₂ · I₂", x: 920, y: 448, align: "left", dir: "ltr", fontSize: 24, mono: true, color: "#1e293b", startAt: 0.50, endAt: 0.57 },
      { id: "s7-f2", type: "formula", formula: "I₁ / I₂ = V₂ / V₁ = N₂ / N₁ = 1 / a", x: 920, y: 478, width: 580, height: 76, fontSize: 26, color: "#047857", fillTint: "rgba(4, 120, 87, 0.07)", startAt: 0.56, endAt: 0.69 },

      // Card 3: Impedance transformation (Left Side)
      { id: "s7-c3-b", type: "rect", x: 90, y: 190, width: 730, height: 470, fill: "rgba(190, 18, 60, 0.04)", color: "#be123c", startAt: 0.68, endAt: 0.76 },
      { id: "s7-c3-t", type: "text", text: "ثالثاً: نقل الممانعة (Impedance Transformation)", x: 785, y: 245, align: "right", dir: "rtl", fontSize: 26, bold: true, color: "#be123c", startAt: 0.73, endAt: 0.81 },
      { id: "s7-c3-d1", type: "text", text: "Z₁ = V₁ / I₁ = (a · V₂) / (I₂ / a) = a² · (V₂ / I₂)", x: 130, y: 310, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#1e293b", startAt: 0.79, endAt: 0.87 },
      { id: "s7-f3", type: "formula", formula: "Z₁ = a² × Z₂", x: 165, y: 365, width: 580, height: 90, fontSize: 34, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.08)", startAt: 0.85, endAt: 0.94 },
      { id: "s7-c3-n", type: "text", text: "Z₁: الممانعة المنظورة من الابتدائي  |  Z₂: ممانعة الحمل الفعلي", x: 785, y: 515, align: "right", dir: "rtl", fontSize: 21, color: "#1e293b", startAt: 0.92, endAt: 0.98 },
      { id: "s7-hl", type: "highlight", x: 165, y: 365, width: 580, height: 90, tint: "rgba(250, 204, 21, 0.20)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 8: TYPES, MATERIALS & IDEAL TRANSFORMER SOLVED EXAMPLE (PDF pp.10,13-16)
  // =========================================================================
  {
    id: "scene-8-ideal-example",
    chapterId: "lecture-2",
    chapterTitle: "المحاضرة الثانية: المحولة المثالية",
    title: "أنواع المحولات ومثال المحولة المثالية",
    pdfPages: "صفحة ١٠–١٦",
    fallbackDurationSec: 28,
    narrationText:
      "تصنف المحولات حسب الجهد إلى رافعة حيث N2 أكبر من N1، وخافضة حيث N2 أصغر من N1، ومحولات عزل حيث a تساوي واحد. وتصنع القلوب من فولاذ السيليكون الرقائقي مع ملفات نحاسية. نطبق الآن المثال المحلول: محولة مثالية عدد لفات الابتدائي ٥٠٠ والثانوي ١٠٠، جهد المصدر ٢٤٠ فولت، وحمل ١٠ أوم. أولاً نحسب نسبة التحويل a تساوي ٥٠٠ على ١٠٠ وتساوي ٥. ثانياً الجهد الثانوي V2 يساوي ٢٤٠ على ٥ ويساوي ٤٨ فولت. ثالثاً التيار الثانوي ٤.٨ أمبير والابتدائي ٠.٩٦ أمبير. رابعاً القدرة ٢٣٠.٤ واط، والمقاومة المنقولة للابتدائي تساوي ٢٥ في ١٠ أي ٢٥٠ أوم.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "تصنيف المحولات: رافعة (a<1)، خافضة (a>1)، عزل (a=1)؛ وقلب سيليكوني رقائقي." },
      { start: 0.35, end: 0.70, text: "المثال: N₁=500, N₂=100, V₁=240V, R₂=10Ω ⇐ a=5, V₂=48V, I₂=4.8A, I₁=0.96A." },
      { start: 0.70, end: 1.0, text: "القدرة المستهلكة P = 230.4 W والمقاومة المنقولة للابتدائي R₁ = a²R₂ = 250 Ω." },
    ],
    keyFormulas: [
      { title: "محولة رافعة / خافضة", expression: "Step-Up: a < 1  |  Step-Down: a > 1", note: "محولة العزل: N₂ = N₁ (a = 1)" },
      { title: "نتائج المثال", expression: "a = 5, V₂ = 48V, I₂ = 4.8A, I₁ = 0.96A", note: "P = 230.4 W, R₁ = 250 Ω" },
    ],
    elements: [
      { id: "s8-l", type: "text", text: "Lecture 2 · Types & Example (Pages 5–8)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s8-h1", type: "heading", text: "٧. أنواع المحولات ومثال المحولة المثالية", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Right top: Types & Materials
      { id: "s8-typ-b", type: "rect", x: 890, y: 175, width: 630, height: 270, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.13, endAt: 0.21 },
      { id: "s8-t1", type: "text", text: "• رافعة للجهد (Step-Up):   N₂ > N₁  (a < 1)  ⇒ V₂ > V₁", x: 1500, y: 222, align: "right", dir: "rtl", fontSize: 21, bold: true, color: "#047857", startAt: 0.17, endAt: 0.25 },
      { id: "s8-t2", type: "text", text: "• خافضة للجهد (Step-Down): N₂ < N₁  (a > 1)  ⇒ V₂ < V₁", x: 1500, y: 275, align: "right", dir: "rtl", fontSize: 21, bold: true, color: "#0369a1", startAt: 0.24, endAt: 0.31 },
      { id: "s8-t3", type: "text", text: "• محولة عزل (Isolation):    N₂ = N₁  (a = 1)  ⇒ V₂ = V₁", x: 1500, y: 328, align: "right", dir: "rtl", fontSize: 21, color: "#1e293b", startAt: 0.30, endAt: 0.36 },
      { id: "s8-t4", type: "text", text: "• المواد: قلب فولاذ سيليكوني رقائقي + ملفات نحاسية + عزل مايكا", x: 1500, y: 392, align: "right", dir: "rtl", fontSize: 19, color: "#b45309", bold: true, startAt: 0.35, endAt: 0.42 },

      // Right bottom: Practical applications
      { id: "s8-app-b", type: "rect", x: 890, y: 475, width: 630, height: 210, fill: "rgba(180, 83, 9, 0.04)", color: "#b45309", startAt: 0.38, endAt: 0.45 },
      { id: "s8-app-h", type: "text", text: "التطبيقات الأساسية (صفحة ١٦):", x: 1500, y: 518, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#b45309", startAt: 0.41, endAt: 0.47 },
      { id: "s8-app-1", type: "text", text: "نقل القدرة لمسافات طويلة (رفع الجهد) · التوزيع (خفض الجهد)", x: 1500, y: 568, align: "right", dir: "rtl", fontSize: 19, color: "#1e293b", startAt: 0.45, endAt: 0.51 },
      { id: "s8-app-2", type: "text", text: "العزل الكهربائي · مطابقة الممانعات (Impedance Matching)", x: 1500, y: 618, align: "right", dir: "rtl", fontSize: 19, color: "#1e293b", startAt: 0.49, endAt: 0.55 },

      // Left Side: 6-step Solved Example
      { id: "s8-ex-b", type: "rect", x: 75, y: 175, width: 780, height: 615, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.46, endAt: 0.54 },
      { id: "s8-ex-h", type: "text", text: "مثال محلول (صفحة ١٤–١٥): N₁=500, N₂=100, V₁=240V, R₂=10Ω", x: 830, y: 222, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#047857", startAt: 0.50, endAt: 0.59 },
      { id: "s8-s1", type: "text", text: "Step 1: a = N₁ / N₂ = 500 / 100 = 5", x: 105, y: 290, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#1e293b", startAt: 0.58, endAt: 0.65 },
      { id: "s8-s2", type: "text", text: "Step 2: V₂ = V₁ / a = 240 / 5 = 48 V", x: 105, y: 355, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#0369a1", bold: true, startAt: 0.64, endAt: 0.71 },
      { id: "s8-s3", type: "text", text: "Step 3: I₂ = V₂ / R₂ = 48 / 10 = 4.8 A", x: 105, y: 420, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#1e293b", startAt: 0.70, endAt: 0.77 },
      { id: "s8-s4", type: "text", text: "Step 4: I₁ = I₂ / a = 4.8 / 5 = 0.96 A", x: 105, y: 485, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#0369a1", bold: true, startAt: 0.76, endAt: 0.83 },
      { id: "s8-s5", type: "text", text: "Step 5: P₂ = V₂ × I₂ = 48 × 4.8 = 230.4 W  (= P₁)", x: 105, y: 550, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#047857", bold: true, startAt: 0.82, endAt: 0.89 },
      { id: "s8-s6", type: "text", text: "Step 6: R₁ = a² × R₂ = 5² × 10 = 250 Ω", x: 105, y: 615, align: "left", dir: "ltr", fontSize: 23, mono: true, color: "#be123c", bold: true, startAt: 0.88, endAt: 0.95 },
      { id: "s8-ver", type: "text", text: "Verification: I₁ = V₁ / R₁ = 240 / 250 = 0.96 A ✓", x: 105, y: 695, align: "left", dir: "ltr", fontSize: 22, mono: true, bold: true, color: "#047857", startAt: 0.93, endAt: 0.98 },
      { id: "s8-hl", type: "highlight", x: 95, y: 668, width: 695, height: 40, tint: "rgba(250, 204, 21, 0.25)", startAt: 0.96, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 9: LECTURE 3 - PRACTICAL TRANSFORMER & LOSSES (PDF pp. 17–19)
  // =========================================================================
  {
    id: "scene-9-practical-losses",
    chapterId: "lecture-3",
    chapterTitle: "المحاضرة الثالثة: المحولة العملية",
    title: "المحولة العملية ومفاقيد النحاس والحديد",
    pdfPages: "صفحة ١٧–١٩",
    fallbackDurationSec: 26,
    narrationText:
      "نبدأ المحاضرة الثالثة: المحولة العملية أحادية الطور. على عكس المحولة المثالية، تتراوح كفاءتها بين ٩٥ و٩٩ بالمئة ولها مقاومة ملفات وتنظيم جهد من ٢ إلى ٥ بالمئة. كما نرى في الدائرة المكافئة، تظهر مقاومة الملفات R1 و R2 ومفاعلة التسرب X1 و X2، بالإضافة لفرع القلب الحديدي R0 و X0. وتنقسم المفاقيد إلى نوعين: مفاقيد نحاسية I تربيع في R وهي متغيرة تزداد مع مربع تيار الحمل، ومفاقيد حديدية ثابتة تشمل الهسترة والتيارات الدوامة، ونقللها بتصنيع القلب من صفائح فولاذ رقيقة معزولة.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "المحولة العملية: كفاءة 95–99%، تنظيم جهد 2–5%، وتحتوي مقاومة R وفرع تمغنط R₀, X₀." },
      { start: 0.35, end: 0.68, text: "المفاقيد النحاسية: I₁²R₁ + I₂²R₂ (متغيرة تتناسب طردياً مع مربع الحمل)." },
      { start: 0.68, end: 1.0, text: "المفاقيد الحديدية: هسترة + تيارات دوامة (ثابتة لا تعتمد على الحمل، تقل بالصفائح المعزولة)." },
    ],
    keyFormulas: [
      { title: "المفاقيد النحاسية", expression: "P_cu = I₁²R₁ + I₂²R₂", note: "مفاقيد متغيرة مع تيار الحمل" },
      { title: "المفاقيد الحديدية", expression: "P_iron = P_hysteresis + P_eddy", note: "مفاقيد ثابتة تعتمد على الجهد والتردد" },
    ],
    elements: [
      { id: "s9-l", type: "text", text: "Lecture 3 · Practical Transformer (Pages 1–2)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s9-h1", type: "heading", text: "٨. المحولة العملية والمفاقيد", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Comparison table (Top Right)
      {
        id: "s9-tbl",
        type: "table",
        x: 910,
        y: 175,
        colWidths: [250, 175, 175],
        rowHeight: 46,
        dir: "ltr",
        rows: [
          ["Parameter", "Ideal", "Practical"],
          ["Efficiency", "100%", "95–99%"],
          ["Losses", "None", "Present"],
          ["Voltage Reg.", "0%", "2–5%"],
          ["Winding R", "Zero", "Non-zero"],
        ],
        color: "#0369a1",
        startAt: 0.14,
        endAt: 0.34,
      },

      // Practical Equivalent Circuit (Left Top)
      { id: "s9-ec-t", type: "text", text: "Fig.(1.b): Practical Equivalent Circuit", x: 440, y: 175, align: "center", dir: "ltr", fontSize: 21, bold: true, color: "#1e293b", startAt: 0.25, endAt: 0.31 },
      { id: "s9-v1-in", type: "path", points: [{ x: 95, y: 255 }, { x: 145, y: 255 }], arrowEnd: true, color: "#0369a1", liveEffect: "currentPulse", startAt: 0.30, endAt: 0.34 },
      { id: "s9-r1", type: "resistor", x1: 145, y1: 255, x2: 235, y2: 255, peaks: 4, amplitude: 11, color: "#be123c", startAt: 0.33, endAt: 0.38 },
      { id: "s9-x1", type: "coil", x1: 235, y1: 255, x2: 325, y2: 255, turns: 4, amplitude: 14, side: -1, color: "#0369a1", startAt: 0.37, endAt: 0.42 },
      // Shunt branch R0, X0
      { id: "s9-sh1", type: "path", points: [{ x: 365, y: 255 }, { x: 365, y: 285 }, { x: 325, y: 285 }, { x: 325, y: 315 }], color: "#1e293b", startAt: 0.41, endAt: 0.44 },
      { id: "s9-r0", type: "resistor", x1: 325, y1: 315, x2: 325, y2: 385, peaks: 4, amplitude: 10, color: "#b45309", startAt: 0.43, endAt: 0.47 },
      { id: "s9-sh2", type: "path", points: [{ x: 365, y: 285 }, { x: 405, y: 285 }, { x: 405, y: 315 }], color: "#1e293b", startAt: 0.45, endAt: 0.48 },
      { id: "s9-x0", type: "coil", x1: 405, y1: 315, x2: 405, y2: 385, turns: 4, amplitude: 12, side: 1, color: "#047857", startAt: 0.47, endAt: 0.51 },
      { id: "s9-sh3", type: "path", points: [{ x: 325, y: 385 }, { x: 325, y: 415 }, { x: 405, y: 415 }, { x: 405, y: 385 }], color: "#1e293b", startAt: 0.50, endAt: 0.53 },
      { id: "s9-bot", type: "path", points: [{ x: 95, y: 415 }, { x: 465, y: 415 }], color: "#1e293b", startAt: 0.51, endAt: 0.55 },
      // Ideal core transformer middle
      { id: "s9-top2", type: "path", points: [{ x: 325, y: 255 }, { x: 465, y: 255 }], color: "#1e293b", startAt: 0.53, endAt: 0.56 },
      { id: "s9-pcoil", type: "coil", x1: 465, y1: 255, x2: 465, y2: 415, turns: 5, amplitude: 15, side: -1, color: "#0369a1", startAt: 0.55, endAt: 0.59 },
      { id: "s9-core1", type: "path", points: [{ x: 490, y: 255 }, { x: 490, y: 415 }], color: "#1e293b", startAt: 0.58, endAt: 0.60 },
      { id: "s9-core2", type: "path", points: [{ x: 502, y: 255 }, { x: 502, y: 415 }], color: "#1e293b", startAt: 0.59, endAt: 0.61 },
      { id: "s9-scoil", type: "coil", x1: 528, y1: 255, x2: 528, y2: 415, turns: 5, amplitude: 15, side: 1, color: "#be123c", startAt: 0.60, endAt: 0.64 },
      { id: "s9-r2", type: "resistor", x1: 528, y1: 255, x2: 620, y2: 255, peaks: 4, amplitude: 11, color: "#be123c", startAt: 0.63, endAt: 0.67 },
      { id: "s9-x2", type: "coil", x1: 620, y1: 255, x2: 710, y2: 255, turns: 4, amplitude: 14, side: -1, color: "#0369a1", startAt: 0.66, endAt: 0.70 },
      { id: "s9-load", type: "rect", x: 745, y: 280, width: 45, height: 110, color: "#1e293b", startAt: 0.69, endAt: 0.73 },
      { id: "s9-wout", type: "path", points: [{ x: 710, y: 255 }, { x: 767, y: 255 }, { x: 767, y: 280 }], color: "#1e293b", startAt: 0.71, endAt: 0.74 },
      { id: "s9-wout2", type: "path", points: [{ x: 767, y: 390 }, { x: 767, y: 415 }, { x: 528, y: 415 }], color: "#1e293b", startAt: 0.72, endAt: 0.75 },
      { id: "s9-lbls", type: "text", text: "R₁, X₁          R₀, X₀          R₂, X₂       Load", x: 155, y: 225, align: "left", dir: "ltr", fontSize: 16, mono: true, bold: true, color: "#0369a1", startAt: 0.73, endAt: 0.78 },

      // Bottom Losses boxes
      { id: "s9-cu-b", type: "rect", x: 820, y: 470, width: 700, height: 300, fill: "rgba(190, 18, 60, 0.04)", color: "#be123c", startAt: 0.74, endAt: 0.80 },
      { id: "s9-cu-h", type: "text", text: "أ) المفاقيد النحاسية (Copper Losses)", x: 1495, y: 518, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#be123c", startAt: 0.76, endAt: 0.83 },
      { id: "s9-cu-f", type: "formula", formula: "P_cu = I₁²R₁ + I₂²R₂", x: 860, y: 550, width: 620, height: 68, fontSize: 27, color: "#be123c", startAt: 0.80, endAt: 0.86 },
      { id: "s9-cu-d", type: "text", text: "تُسمى مفاقيد متغيرة لأنها تتناسب طردياً مع مربع تيار الحمل", x: 1495, y: 665, align: "right", dir: "rtl", fontSize: 21, color: "#1e293b", startAt: 0.84, endAt: 0.89 },

      { id: "s9-fe-b", type: "rect", x: 80, y: 470, width: 710, height: 300, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.86, endAt: 0.91 },
      { id: "s9-fe-h", type: "text", text: "ب) المفاقيد الحديدية (Iron / Core Losses)", x: 765, y: 518, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#047857", startAt: 0.88, endAt: 0.93 },
      { id: "s9-fe-1", type: "text", text: "• مفاقيد الهسترة (Hysteresis) + التيارات الدوامة (Eddy Current)", x: 765, y: 580, align: "right", dir: "rtl", fontSize: 20, color: "#1e293b", startAt: 0.91, endAt: 0.95 },
      { id: "s9-fe-2", type: "text", text: "• ثابتة لا تعتمد على الحمل — تقلل برقائق فولاذ معزولة", x: 765, y: 635, align: "right", dir: "rtl", fontSize: 20, bold: true, color: "#047857", startAt: 0.94, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 10: VOLTAGE REGULATION, EFFICIENCY & EMF EQUATION (PDF pp. 19–21)
  // =========================================================================
  {
    id: "scene-10-vr-eff-emf",
    chapterId: "lecture-3",
    chapterTitle: "المحاضرة الثالثة: المحولة العملية",
    title: "تنظيم الجهد، الكفاءة العظمى، ومعادلة القوة الدافعة",
    pdfPages: "صفحة ١٩–٢١",
    fallbackDurationSec: 28,
    narrationText:
      "نحسب تنظيم الجهد VR بالمئة بطرح جهد الحمل الكامل V2 من جهد اللاحمل V20 مقسوماً على V2 في مئة. أما الكفاءة η فتساوي القدرة الخارجة مقسومة على القدرة الخارجة زائداً المفاقيد الكلية في مئة. وتتحقق الكفاءة العظمى عندما تتساوى المفاقيد النحاسية مع المفاقيد الحديدية، أي نسبة الحمل تساوي جذر مفاقيد الحديد على مفاقيد النحاس الكاملة. في المثال الأول لمحولة ٥٠ كيلوفولت أمبير وعامل قدرة ٠.٨: الخرج ٤٠ كيلواط والمفاقيد ١٤٠٠ واط فالكفاءة ٩٦.٦ بالمئة. وأخيراً معادلة القوة الدافعة الفعالة: E يساوي ٤.٤٤ في Φ_m في التردد f في عدد اللفات N.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "تنظيم الجهد VR% = [(V₂₀ - V₂)/V₂] × 100   |   الكفاءة η = [Output / (Output + Losses)] × 100." },
      { start: 0.35, end: 0.68, text: "أقصى كفاءة عند تساوي المفاقيد: Load = √(P_iron / P_cu_full)  (مثال: 79% ومثال 50kVA: η=96.6%)." },
      { start: 0.68, end: 1.0, text: "معادلة القوة الدافعة: E = 4.44 · Φ_m · f · N  (مثال 50kVA: N₁=229, N₂=26, K=8.8)." },
    ],
    keyFormulas: [
      { title: "تنظيم الجهد والكفاءة", expression: "VR% = (V₂₀ - V₂)/V₂ × 100  |  η = Pout/(Pout+Losses)", note: "أقصى كفاءة عندما P_cu = P_iron" },
      { title: "حمل الكفاءة العظمى", expression: "Load = √(P_iron / P_cu_full)", note: "مثال ٢: √(500/800) = 79%" },
      { title: "معادلة الـ EMF", expression: "E = 4.44 · Φ_m · f · N", note: "Φ_m = B_m × A" },
    ],
    elements: [
      { id: "s10-l", type: "text", text: "Lecture 3 · VR, Efficiency & EMF (Pages 3–5)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s10-h1", type: "heading", text: "٩. تنظيم الجهد، الكفاءة، ومعادلة EMF", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Right Column: VR + Efficiency + Examples 1 & 2
      { id: "s10-f1", type: "formula", formula: "VR% = [(V₂₀ - V₂) / V₂] × 100", x: 830, y: 170, width: 685, height: 66, fontSize: 24, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.06)", startAt: 0.13, endAt: 0.22 },
      { id: "s10-f2", type: "formula", formula: "η = [Output / (Output + Losses)] × 100", x: 830, y: 255, width: 685, height: 66, fontSize: 23, color: "#047857", fillTint: "rgba(4, 120, 87, 0.06)", startAt: 0.21, endAt: 0.30 },
      { id: "s10-f3", type: "formula", formula: "Max η (P_cu = P_i): Load = √(P_iron / P_cu_full)", x: 830, y: 340, width: 685, height: 66, fontSize: 21, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.06)", startAt: 0.30, endAt: 0.40 },

      { id: "s10-ex1-b", type: "rect", x: 830, y: 430, width: 685, height: 185, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.40, endAt: 0.47 },
      { id: "s10-ex1-t", type: "text", text: "مثال ١ (ص ٢٠): 50 kVA, pf=0.8, P_cu=800W, P_i=600W", x: 1495, y: 472, align: "right", dir: "rtl", fontSize: 20, bold: true, color: "#047857", startAt: 0.44, endAt: 0.51 },
      { id: "s10-ex1-s", type: "text", text: "P_out = 50×0.8 = 40 kW   |   Losses = 1400 W", x: 855, y: 525, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.50, endAt: 0.56 },
      { id: "s10-ex1-r", type: "text", text: "η = 40000 / (40000 + 1400) × 100 = 96.6%", x: 855, y: 575, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#be123c", startAt: 0.55, endAt: 0.61 },

      { id: "s10-ex2-b", type: "rect", x: 830, y: 635, width: 685, height: 115, fill: "rgba(190, 18, 60, 0.04)", color: "#be123c", startAt: 0.60, endAt: 0.66 },
      { id: "s10-ex2-t", type: "text", text: "مثال ٢: P_iron=500W, P_cu_full=800W ⇒ Max η Load:", x: 1495, y: 675, align: "right", dir: "rtl", fontSize: 20, bold: true, color: "#be123c", startAt: 0.63, endAt: 0.69 },
      { id: "s10-ex2-r", type: "text", text: "Load = √(500 / 800) = 0.79 = 79% of full load", x: 855, y: 722, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#1e293b", startAt: 0.67, endAt: 0.73 },

      // Left Column: EMF Equation + Example
      { id: "s10-emf-b", type: "rect", x: 80, y: 170, width: 710, height: 580, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.68, endAt: 0.75 },
      { id: "s10-emf-h", type: "text", text: "معادلة القوة الدافعة الكهربائية (EMF Equation)", x: 765, y: 218, align: "right", dir: "rtl", fontSize: 25, bold: true, color: "#0369a1", startAt: 0.72, endAt: 0.78 },
      { id: "s10-emf-f1", type: "text", text: "Instantaneous:  e = 2π · Φ · f · N · sin(θ)", x: 110, y: 270, align: "left", dir: "ltr", fontSize: 21, mono: true, color: "#1e293b", startAt: 0.76, endAt: 0.81 },
      { id: "s10-emf-f2", type: "formula", formula: "E_rms = 4.44 · Φ_m · f · N", x: 120, y: 305, width: 630, height: 78, fontSize: 29, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.08)", startAt: 0.79, endAt: 0.86 },

      { id: "s10-ex3-t", type: "text", text: "مثال (ص ٢١): 2200/250V, 50Hz, A=36cm², Bm=1.2T", x: 765, y: 440, align: "right", dir: "rtl", fontSize: 21, bold: true, color: "#047857", startAt: 0.84, endAt: 0.89 },
      { id: "s10-ex3-1", type: "text", text: "Φ_m = B × A = 1.2 × 36×10⁻⁴ = 0.0432 Wb", x: 110, y: 495, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#1e293b", startAt: 0.87, endAt: 0.91 },
      { id: "s10-ex3-2", type: "text", text: "N₁ = 2200 / (4.44 × 0.0432 × 50) = 229 turns", x: 110, y: 545, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", bold: true, startAt: 0.90, endAt: 0.94 },
      { id: "s10-ex3-3", type: "text", text: "N₂ = 250  / (4.44 × 0.0432 × 50) = 26 turns", x: 110, y: 595, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", bold: true, startAt: 0.93, endAt: 0.96 },
      { id: "s10-ex3-4", type: "text", text: "Transformation ratio: K = N₁ / N₂ = 229 / 26 = 8.8", x: 110, y: 655, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#be123c", startAt: 0.95, endAt: 0.98 },
      { id: "s10-hl", type: "highlight", x: 120, y: 305, width: 630, height: 78, tint: "rgba(250, 204, 21, 0.18)", startAt: 0.96, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 11: OPEN-CIRCUIT (OC) TEST & PHASOR DIAGRAM (PDF pp. 22–29)
  // =========================================================================
  {
    id: "scene-11-oc-test",
    chapterId: "lecture-3",
    chapterTitle: "المحاضرة الثالثة: المحولة العملية",
    title: "فحص الدائرة المفتوحة (Open-Circuit Test) والمخطط الطوري",
    pdfPages: "صفحة ٢٢–٢٩",
    fallbackDurationSec: 28,
    narrationText:
      "كيف نقيس بارامترات المحولة عملياً؟ نجري أولاً فحص الدائرة المفتوحة Open Circuit Test. نترك الملف الثانوي مفتوحاً بدون حمل، ونطبق الجهد المقنن على الابتدائي عادة من جهة الجهد المنخفض. فتسحب المحولة تيار اللاحمل الصغير I0 الذي ينقسم في المخطط الطوري إلى مركبتين: تيار المفاقيد الحديدية Iw أو Ic بالطور مع الجهد، وتيار التمغنط Im المتأخر بزاوية تسعين لإنتاج الفيض. وبما أن القدرة المسحوبة P0 تساوي عملياً مفاقيد الحديد، نحسب Rc يساوي V0 تربيع على P0، و Xm يساوي V0 على Im. في المثال المحلول: V0=200V و I0=1.5A و P0=90W، فينتج Rc يساوي ٤٤٤.٤ أوم و Xm يساوي ١٣٩.٩ أوم.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "فحص الدائرة المفتوحة (OC): الثانوي مفتوح، نطبق الجهد المقنن على LV لقياس مفاقيد القلب P₀." },
      { start: 0.35, end: 0.68, text: "تيار اللاحمل I₀ = √(I_w² + I_m²)، حيث I_w = I₀ cos(φ₀) و I_m = I₀ sin(φ₀)." },
      { start: 0.68, end: 1.0, text: "المثال: 200V, 1.5A, 90W ⇐ I_c = 0.45A, I_m = 1.43A ⇐ R_c = 444.4 Ω, X_m = 139.9 Ω." },
    ],
    keyFormulas: [
      { title: "مركبات تيار اللاحمل", expression: "I_w = I₀ cos(φ₀)   |   I_m = I₀ sin(φ₀)", note: "I₀ = √(I_w² + I_m²)" },
      { title: "مقاومة ومفاعلة القلب", expression: "R_c = V₀ / I_w = V₀² / P₀   |   X_m = V₀ / I_m", note: "القدرة المقاسة P₀ ≈ مفاقيد الحديد" },
    ],
    elements: [
      { id: "s11-l", type: "text", text: "Lecture 3 · Open-Circuit Test (Pages 7–13)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s11-h1", type: "heading", text: "١٠. فحص الدائرة المفتوحة (OC Test)", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 40, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Left Top: OC Circuit + Phasor Diagram
      { id: "s11-oc-t", type: "text", text: "Fig.(2): Open-Circuit Equivalent & Phasor", x: 390, y: 165, align: "center", dir: "ltr", fontSize: 20, bold: true, color: "#0369a1", startAt: 0.12, endAt: 0.18 },
      // Shunt magnetizing circuit
      { id: "s11-in1", type: "path", points: [{ x: 95, y: 230 }, { x: 335, y: 230 }], arrowEnd: true, color: "#0369a1", liveEffect: "currentPulse", startAt: 0.17, endAt: 0.23 },
      { id: "s11-rc-b", type: "path", points: [{ x: 195, y: 230 }, { x: 195, y: 265 }], color: "#b45309", startAt: 0.22, endAt: 0.25 },
      { id: "s11-rc", type: "resistor", x1: 195, y1: 265, x2: 195, y2: 345, peaks: 4, amplitude: 10, color: "#b45309", startAt: 0.24, endAt: 0.29 },
      { id: "s11-xm-b", type: "path", points: [{ x: 280, y: 230 }, { x: 280, y: 265 }], color: "#047857", startAt: 0.26, endAt: 0.29 },
      { id: "s11-xm", type: "coil", x1: 280, y1: 265, x2: 280, y2: 345, turns: 4, amplitude: 12, side: 1, color: "#047857", startAt: 0.28, endAt: 0.33 },
      { id: "s11-bot", type: "path", points: [{ x: 95, y: 380 }, { x: 335, y: 380 }], color: "#1e293b", startAt: 0.32, endAt: 0.36 },
      { id: "s11-j1", type: "path", points: [{ x: 195, y: 345 }, { x: 195, y: 380 }], color: "#1e293b", startAt: 0.33, endAt: 0.35 },
      { id: "s11-j2", type: "path", points: [{ x: 280, y: 345 }, { x: 280, y: 380 }], color: "#1e293b", startAt: 0.34, endAt: 0.36 },
      { id: "s11-lbl-oc", type: "text", text: "V₀, I₀      R_c(Iw)   X_m(Im)     Secondary Open", x: 90, y: 418, align: "left", dir: "ltr", fontSize: 16, mono: true, bold: true, color: "#1e293b", startAt: 0.35, endAt: 0.41 },

      // Phasor diagram next to OC circuit
      { id: "s11-ph-v1", type: "path", points: [{ x: 470, y: 315 }, { x: 470, y: 195 }], arrowEnd: true, color: "#1e293b", startAt: 0.39, endAt: 0.44 },
      { id: "s11-ph-e1", type: "path", points: [{ x: 470, y: 315 }, { x: 470, y: 430 }], arrowEnd: true, color: "#475569" as never, startAt: 0.42, endAt: 0.46 },
      { id: "s11-ph-phi", type: "path", points: [{ x: 470, y: 315 }, { x: 670, y: 315 }], arrowEnd: true, color: "#047857", liveEffect: "fluxPulse", startAt: 0.44, endAt: 0.49 },
      { id: "s11-ph-i0", type: "path", points: [{ x: 470, y: 315 }, { x: 615, y: 245 }], arrowEnd: true, color: "#be123c", startAt: 0.48, endAt: 0.54 },
      { id: "s11-ph-d1", type: "path", points: [{ x: 615, y: 245 }, { x: 615, y: 315 }], dashed: true, color: "#b45309", startAt: 0.52, endAt: 0.56 },
      { id: "s11-ph-d2", type: "path", points: [{ x: 615, y: 245 }, { x: 470, y: 245 }], dashed: true, color: "#b45309", startAt: 0.54, endAt: 0.58 },
      { id: "s11-ph-lbl", type: "text", text: "V₁ (top) · I₀ (red) · Im along Φ · Iw along V₁", x: 460, y: 460, align: "left", dir: "ltr", fontSize: 16, mono: true, color: "#be123c", startAt: 0.56, endAt: 0.62 },

      // Right Column: Theory + Formulas
      { id: "s11-t1", type: "text", text: "• الغرض: قياس المفاقيد الحديدية (P₀ ≈ P_iron) ومعاملات التمغنط", x: 1510, y: 195, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.16, endAt: 0.28 },
      { id: "s11-t2", type: "text", text: "• يُترك الثانوي مفتوحاً (I₂ = 0) ويُطبق الجهد المقنن على الابتدائي", x: 1510, y: 245, align: "right", dir: "rtl", fontSize: 21, color: "#1e293b", startAt: 0.27, endAt: 0.37 },
      { id: "s11-f1", type: "formula", formula: "cos(φ₀) = P₀ / (V₀ · I₀)   |   I₀ = √(Iw² + Im²)", x: 800, y: 285, width: 715, height: 66, fontSize: 22, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.06)", startAt: 0.38, endAt: 0.50 },
      { id: "s11-f2", type: "formula", formula: "Iw = I₀ cos(φ₀)   |   Im = I₀ sin(φ₀)", x: 800, y: 372, width: 715, height: 64, fontSize: 23, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.06)", startAt: 0.50, endAt: 0.61 },
      { id: "s11-f3", type: "formula", formula: "R_c = V₀ / Iw = V₀² / P₀   |   X_m = V₀ / Im", x: 800, y: 458, width: 715, height: 64, fontSize: 22, color: "#047857", fillTint: "rgba(4, 120, 87, 0.06)", startAt: 0.60, endAt: 0.70 },

      // Bottom Solved Example (PDF pp. 28–29)
      { id: "s11-ex-b", type: "rect", x: 80, y: 545, width: 1435, height: 260, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.68, endAt: 0.75 },
      { id: "s11-ex-h", type: "text", text: "مثال (ص ٢٨–٢٩): محولة 25 kVA, 2000/200 V — نتائج فحص OC على LV: V₀=200V, I₀=1.5A, P₀=90W", x: 1490, y: 588, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#047857", startAt: 0.72, endAt: 0.80 },
      { id: "s11-ex-1", type: "text", text: "Step 1: cos(φ₀) = 90 / (200×1.5) = 0.30   ⇒   Ic = 1.5×0.30 = 0.45 A", x: 115, y: 642, align: "left", dir: "ltr", fontSize: 21, mono: true, color: "#1e293b", startAt: 0.79, endAt: 0.86 },
      { id: "s11-ex-2", type: "text", text: "        sin(φ₀) = √(1 - 0.30²) = 0.954   ⇒   Im = 1.5×0.954 = 1.43 A", x: 115, y: 690, align: "left", dir: "ltr", fontSize: 21, mono: true, color: "#1e293b", startAt: 0.85, endAt: 0.92 },
      { id: "s11-ex-3", type: "text", text: "Step 2 & 3: Rc = 200 / 0.45 = 444.4 Ω   |   Xm = 200 / 1.43 = 139.9 Ω", x: 115, y: 750, align: "left", dir: "ltr", fontSize: 23, mono: true, bold: true, color: "#be123c", startAt: 0.91, endAt: 0.98 },
      { id: "s11-hl", type: "highlight", x: 110, y: 722, width: 1050, height: 40, tint: "rgba(250, 204, 21, 0.25)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 12 (NEW): SOLVED OC EXAMPLE 50 kVA & PROBLEM 1 (PDF pp. 26–27, 30)
  // =========================================================================
  {
    id: "scene-11b-oc-ex-prob1",
    chapterId: "lecture-3",
    chapterTitle: "المحاضرة الثالثة: المحولة العملية",
    title: "حل مسائل فحص الدائرة المفتوحة: مثال 50 kVA ومسألة 1",
    pdfPages: "صفحة ٢٦–٢٧ و ٣٠",
    fallbackDurationSec: 28,
    narrationText:
      "نحل الآن مسائل فحص الدائرة المفتوحة الرياضية خطوة بخطوة. في المثال الأول صفحة ٢٦ لمحولة ٥٠ كيلوفولت أمبير، الجهد ٢٤٠ فولت، التيار ١.٢ أمبير، والقدرة ١٢٠ واط. مفاقيد القلب تساوي ١٢٠ واط، وعامل القدرة يساوي ١٢٠ على ٢٨٨ أي ٠.٤١٧ متأخر. فنحسب Iw يساوي ٠.٥ أمبير، و Im يساوي ١.٠٩ أمبير. ننتقل إلى المسألة الأولى في صفحة ٣٠ لمحولة ٧٥ كيلوفولت أمبير: V0 يساوي ٤٠٠ فولت، I0 يساوي ٣.٥ أمبير، و P0 يساوي ٣٥٠ واط. عامل القدرة يساوي ٣٥٠ على ١٤٠٠ أي ٠.٢٥، وتيار المفاقيد Iw يساوي ٠.٨٧٥ أمبير، وتيار التمغنط Im يساوي ٣.٣٨٩ أمبير. وبالتحقق تحت الجذر نجد مجموعهما يساوي ٣.٥ أمبير تماماً.",
    subtitles: [
      { start: 0.0, end: 0.45, text: "مثال 50 kVA (ص ٢٦–٢٧): P₀ = 120 W ⇐ cos(φ₀) = 0.417, Iw = 0.50 A, Im = 1.09 A." },
      { start: 0.45, end: 1.0, text: "مسألة 1 (ص ٣٠): 75 kVA ⇐ cos(φ₀)=0.25, Iw=0.875 A, Im=3.389 A والتحقق I₀=3.5 A." },
    ],
    keyFormulas: [
      { title: "مثال 50 kVA (ص ٢٦–٢٧)", expression: "cos φ₀ = 0.417 | Iw = 0.50 A | Im = 1.09 A", note: "Im = √(1.2² - 0.50²) = 1.09 A" },
      { title: "Problem 1 (ص ٣٠)", expression: "cos φ₀ = 0.25 | Iw = 0.875 A | Im = 3.389 A", note: "التحقق: √(0.875² + 3.389²) = 3.5 A ✓" },
    ],
    elements: [
      { id: "s11b-l", type: "text", text: "Lecture 3 · Solved Math Problems (Pages 10–14)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s11b-h1", type: "heading", text: "حل المسائل الرياضية: مثال 50 kVA ومسألة 1", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Right Panel: Example (pp. 26–27)
      { id: "s11b-ex-b", type: "rect", x: 815, y: 170, width: 705, height: 635, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.12, endAt: 0.19 },
      { id: "s11b-ex-h", type: "text", text: "مثال (ص ٢٦–٢٧): 50 kVA, 2400/240 V, 60 Hz", x: 1495, y: 215, align: "right", dir: "rtl", fontSize: 23, bold: true, color: "#0369a1", startAt: 0.16, endAt: 0.23 },
      { id: "s11b-ex-g", type: "text", text: "OC Test (LV): V₀ = 240 V,  I₀ = 1.2 A,  P₀ = 120 W", x: 840, y: 268, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.22, endAt: 0.28 },
      { id: "s11b-ex-1", type: "text", text: "1) Core Loss = P₀ = 120 W", x: 840, y: 332, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.27, endAt: 0.33 },
      { id: "s11b-ex-2", type: "text", text: "2) cos(φ₀) = P₀ / (V₀ × I₀) = 120 / (240 × 1.2) = 0.417 lag", x: 840, y: 392, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#1e293b", startAt: 0.32, endAt: 0.39 },
      { id: "s11b-ex-3", type: "text", text: "3) Iw = I₀ × cos(φ₀) = 1.2 × 0.417 = 0.50 A", x: 840, y: 454, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#0369a1", startAt: 0.38, endAt: 0.44 },
      { id: "s11b-ex-4", type: "text", text: "4) sin(φ₀) = √(1 - 0.417²) = 0.909", x: 840, y: 516, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.43, endAt: 0.48 },
      { id: "s11b-ex-5", type: "text", text: "   Im = 1.2 × 0.909 = 1.09 A", x: 840, y: 568, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#be123c", startAt: 0.47, endAt: 0.52 },
      { id: "s11b-ex-6", type: "formula", formula: "Alt: Im = √(1.2² - 0.50²) = √1.19 = 1.09 A", x: 845, y: 635, width: 645, height: 68, fontSize: 20, color: "#be123c", fillTint: "rgba(190,18,60,0.06)", startAt: 0.51, endAt: 0.57 },

      // Left Panel: Problem 1 (p. 30)
      { id: "s11b-p1-b", type: "rect", x: 75, y: 170, width: 705, height: 635, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.54, endAt: 0.61 },
      { id: "s11b-p1-h", type: "text", text: "المسألة ١ (Problem 1 - ص ٣٠): 75 kVA, 3300/400 V", x: 755, y: 215, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#047857", startAt: 0.58, endAt: 0.65 },
      { id: "s11b-p1-g", type: "text", text: "Given (LV): V₀ = 400 V,  I₀ = 3.5 A,  P₀ = 350 W", x: 100, y: 268, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.64, endAt: 0.70 },
      { id: "s11b-p1-1", type: "text", text: "1) Core Loss = P₀ = 350 W", x: 100, y: 332, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.69, endAt: 0.75 },
      { id: "s11b-p1-2", type: "text", text: "2) cos(φ₀) = 350 / (400 × 3.5) = 350 / 1400 = 0.25 lag", x: 100, y: 392, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#1e293b", startAt: 0.74, endAt: 0.80 },
      { id: "s11b-p1-3", type: "text", text: "3) Iw = 3.5 × 0.25 = 0.875 A", x: 100, y: 454, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#0369a1", startAt: 0.79, endAt: 0.85 },
      { id: "s11b-p1-4", type: "text", text: "4) sin(φ₀) = √(1 - 0.25²) = 0.9682  ⇒  Im = 3.389 A", x: 100, y: 516, align: "left", dir: "ltr", fontSize: 18, mono: true, bold: true, color: "#be123c", startAt: 0.84, endAt: 0.91 },
      { id: "s11b-p1-5", type: "formula", formula: "5) Verify: I₀ = √(0.875² + 3.389²) = 3.50 A ✓", x: 105, y: 635, width: 645, height: 68, fontSize: 20, color: "#047857", fillTint: "rgba(4,120,87,0.08)", startAt: 0.90, endAt: 0.97 },
      { id: "s11b-hl", type: "highlight", x: 105, y: 635, width: 645, height: 68, tint: "rgba(250, 204, 21, 0.22)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 13 (NEW): PROBLEM 2 & PROBLEM 3 (PDF pp. 30–31)
  // =========================================================================
  {
    id: "scene-11c-prob2-prob3",
    chapterId: "lecture-3",
    chapterTitle: "المحاضرة الثالثة: المحولة العملية",
    title: "حل المسائل الرياضية: مسألة 2 ومسألة 3 (التحويل لجهة HV)",
    pdfPages: "صفحة ٣٠–٣١",
    fallbackDurationSec: 30,
    narrationText:
      "نواصل حل مسائل المحاضرة الثالثة. في المسألة الثانية لمحولة ٤٠ كيلوفولت أمبير، فحص الدائرة المفتوحة أعطى ٢٠٠ فولت، ٢.٨ أمبير، و ١٨٠ واط. نحسب تيار المفاقيد Iw يساوي ١٨٠ على ٢٠٠ أي ٠.٩ أمبير، وتيار التمغنط Im يساوي ٢.٦٥١ أمبير. ثم نحسب مقاومة القلب Rc بطريقتين: قسمة V0 على Iw أو مربع الجهد على القدرة، وفي الحالتين تساوي ٢٢٢.٢٢ أوم، والمفاعلة Xm تساوي ٧٥.٤٤ أوم. أما في المسألة الثالثة لمحولة ٥٠ كيلوفولت أمبير، ٦٦٠٠ على ٦٦٠ فولت، نجد عند جهة الجهد المنخفض Rc تساوي ٨٧١.٢ أوم و Xm تساوي ٣٥٦.٦ أوم. ثم نحسب نسبة اللفات a وتساوي ١٠، وبضرب القيم في مربع النسبة أي ١٠٠، ننقلها إلى جهة الجهد العالي فتصبح Rc تساوي ٨٧.١٢ كيلو أوم و Xm تساوي ٣٥.٦٦ كيلو أوم.",
    subtitles: [
      { start: 0.0, end: 0.48, text: "مسألة 2 (40 kVA): Iw=0.90 A, Im=2.651 A ⇐ Rc=222.22 Ω (بالطريقتين), Xm=75.44 Ω." },
      { start: 0.48, end: 1.0, text: "مسألة 3 (50 kVA): على LV لدينا Rc=871.2Ω, Xm=356.6Ω وبنسبة a=10 تصبح على HV مضروبة بـ 100." },
    ],
    keyFormulas: [
      { title: "Problem 2 (ص ٣٠–٣١)", expression: "Rc = 222.22 Ω   |   Xm = 75.44 Ω", note: "Iw = 0.90 A, Im = 2.651 A" },
      { title: "Problem 3 (ص ٣١)", expression: "a = 10 ⇒ Rc_HV = 87,120 Ω | Xm_HV = 35,660 Ω", note: "Z_HV = a² × Z_LV" },
    ],
    elements: [
      { id: "s11c-l", type: "text", text: "Lecture 3 · Problems 2 & 3 (Pages 14–15)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s11c-h1", type: "heading", text: "حل المسائل الرياضية: مسألة 2 ومسألة 3", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Right Panel: Problem 2 (pp. 30–31)
      { id: "s11c-p2-b", type: "rect", x: 815, y: 170, width: 705, height: 635, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.12, endAt: 0.19 },
      { id: "s11c-p2-h", type: "text", text: "المسألة ٢ (Problem 2): 40 kVA, 4000/200 V, 60 Hz", x: 1495, y: 215, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.16, endAt: 0.22 },
      { id: "s11c-p2-g", type: "text", text: "OC (LV): V₀ = 200 V,  I₀ = 2.8 A,  P₀ = 180 W", x: 840, y: 268, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#1e293b", startAt: 0.21, endAt: 0.26 },
      { id: "s11c-p2-1", type: "text", text: "1) Iw = P₀ / V₀ = 180 / 200 = 0.90 A", x: 840, y: 328, align: "left", dir: "ltr", fontSize: 19, mono: true, bold: true, color: "#0369a1", startAt: 0.25, endAt: 0.31 },
      { id: "s11c-p2-2", type: "text", text: "   Im = √(2.8² - 0.90²) = √7.03 = 2.651 A", x: 840, y: 378, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.30, endAt: 0.36 },
      { id: "s11c-p2-3", type: "text", text: "2) Rc (Method 1) = 200 / 0.90 = 222.22 Ω", x: 840, y: 440, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#047857", startAt: 0.35, endAt: 0.41 },
      { id: "s11c-p2-4", type: "text", text: "   Rc (Method 2) = 200² / 180 = 222.22 Ω", x: 840, y: 488, align: "left", dir: "ltr", fontSize: 18, mono: true, bold: true, color: "#047857", startAt: 0.40, endAt: 0.45 },
      { id: "s11c-p2-5", type: "text", text: "3) Xm = V₀ / Im = 200 / 2.651 = 75.44 Ω", x: 840, y: 550, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#be123c", startAt: 0.44, endAt: 0.50 },
      { id: "s11c-p2-6", type: "formula", formula: "4) Verify: I₀ = √((200/222.22)² + (200/75.44)²) = 2.8 A ✓", x: 840, y: 635, width: 655, height: 68, fontSize: 17, color: "#0369a1", fillTint: "rgba(2,132,199,0.06)", startAt: 0.49, endAt: 0.55 },

      // Left Panel: Problem 3 (p. 31)
      { id: "s11c-p3-b", type: "rect", x: 75, y: 170, width: 705, height: 635, fill: "rgba(190, 18, 60, 0.04)", color: "#be123c", startAt: 0.52, endAt: 0.59 },
      { id: "s11c-p3-h", type: "text", text: "المسألة ٣ (Problem 3): 50 kVA, 6600/660 V, 50 Hz", x: 755, y: 215, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#be123c", startAt: 0.56, endAt: 0.63 },
      { id: "s11c-p3-g", type: "text", text: "OC (LV): V₀ = 660 V,  I₀ = 2.0 A,  P₀ = 500 W", x: 100, y: 268, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#1e293b", startAt: 0.62, endAt: 0.67 },
      { id: "s11c-p3-1", type: "text", text: "1) Iw = 500 / 660 = 0.758 A   |   Im = √(2² - 0.758²) = 1.851 A", x: 100, y: 332, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.66, endAt: 0.73 },
      { id: "s11c-p3-2", type: "text", text: "2) LV Side: Rc = 660² / 500 = 871.2 Ω", x: 100, y: 398, align: "left", dir: "ltr", fontSize: 19, mono: true, bold: true, color: "#0369a1", startAt: 0.72, endAt: 0.79 },
      { id: "s11c-p3-3", type: "text", text: "            Xm = 660 / 1.851 = 356.6 Ω", x: 100, y: 448, align: "left", dir: "ltr", fontSize: 19, mono: true, bold: true, color: "#0369a1", startAt: 0.78, endAt: 0.84 },
      { id: "s11c-p3-4", type: "text", text: "3) Turns ratio: a = 6600 / 660 = 10", x: 100, y: 515, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.83, endAt: 0.89 },
      { id: "s11c-p3-5", type: "formula", formula: "4) HV Side (× a²=100): Rc_HV = 87.12 kΩ | Xm_HV = 35.66 kΩ", x: 100, y: 635, width: 655, height: 68, fontSize: 17, color: "#be123c", fillTint: "rgba(190,18,60,0.07)", startAt: 0.88, endAt: 0.97 },
      { id: "s11c-hl", type: "highlight", x: 100, y: 635, width: 655, height: 68, tint: "rgba(250, 204, 21, 0.22)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 14 (NEW): PROBLEM 6 (PDF p. 32) & SUMMARY OF OC PROBLEMS
  // =========================================================================
  {
    id: "scene-11d-prob6",
    chapterId: "lecture-3",
    chapterTitle: "المحاضرة الثالثة: المحولة العملية",
    title: "حل المسائل الرياضية: مسألة 6 (صفحة ٣٢) وقوانين النقل",
    pdfPages: "صفحة ٣٢ (نهاية المحاضرة ٣)",
    fallbackDurationSec: 25,
    narrationText:
      "ننهي مسائل المحاضرة الثالثة بالمسألة السادسة صفحة ٣٢: محولة ٢٠ كيلوفولت أمبير، ٢٢٠٠ على ٢٢٠ فولت، نتائج فحص الدائرة المفتوحة على الجهد المنخفض هي ٢٢٠ فولت، ١.٨ أمبير، و ١٥٠ واط. أولاً نجد كوساين فاي نوت يساوي ١٥٠ على ٣٩٦ أي ٠.٣٧٩، وساين فاي نوت يساوي ٠.٩٢٥٥. ثانياً تيار المفاقيد Iw يساوي ٠.٦٨٢ أمبير، وتيار التمغنط Im يساوي ١.٦٦٦ أمبير. ثالثاً على جهة الجهد المنخفض تكون Rc تساوي ٣٢٢.٦٧ أوم، و Xm تساوي ١٣٢.٠٥ أوم. وأخيراً باستخدام قاعدة التلميح Z_HV يساوي a تربيع في Z_LV حيث a تساوي ١٠، ننقل القيم للجهد العالي فتصبح Rc تساوي ٣٢,٢٦٧ أوم و Xm تساوي ١٣,٢٠٥ أوم.",
    subtitles: [
      { start: 0.0, end: 0.45, text: "مسألة 6 (ص ٣٢): cos(φ₀)=0.379, sin(φ₀)=0.9255 ⇐ Iw=0.682 A, Im=1.666 A." },
      { start: 0.45, end: 1.0, text: "على LV: Rc=322.67 Ω, Xm=132.05 Ω ⇐ على HV (×100): Rc=32,267 Ω, Xm=13,205 Ω." },
    ],
    keyFormulas: [
      { title: "المركبات (Problem 6)", expression: "cos φ₀ = 0.379  |  Iw = 0.682 A  |  Im = 1.666 A", note: "sin φ₀ = √(1 - 0.379²) = 0.9255" },
      { title: "التحويل بين LV و HV", expression: "Z_HV = a² × Z_LV   (a = 2200/220 = 10)", note: "Rc_HV = 32.27 kΩ, Xm_HV = 13.21 kΩ" },
    ],
    elements: [
      { id: "s11d-l", type: "text", text: "Lecture 3 · Problem 6 (Page 16)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#0369a1", startAt: 0.02, endAt: 0.08 },
      { id: "s11d-h1", type: "heading", text: "حل المسألة السادسة (Problem 6 - صفحة ٣٢)", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Right Side: Problem Statement & Hint
      { id: "s11d-prob-b", type: "rect", x: 890, y: 175, width: 630, height: 310, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.13, endAt: 0.21 },
      { id: "s11d-prob-t", type: "text", text: "المعطيات: 20 kVA, 2200/220 V, 50 Hz (فحص OC على LV)", x: 1495, y: 222, align: "right", dir: "rtl", fontSize: 21, bold: true, color: "#0369a1", startAt: 0.17, endAt: 0.25 },
      { id: "s11d-g1", type: "text", text: "V₀ = 220 V   |   I₀ = 1.8 A   |   P₀ = 150 W", x: 920, y: 280, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#1e293b", startAt: 0.23, endAt: 0.30 },
      { id: "s11d-hint", type: "formula", formula: "Hint: Z_HV = a² × Z_LV   (a = 2200/220 = 10)", x: 915, y: 350, width: 580, height: 78, fontSize: 20, color: "#b45309", fillTint: "rgba(180,83,9,0.07)", startAt: 0.29, endAt: 0.38 },

      // Left Side: 4-Step Full Solution
      { id: "s11d-sol-b", type: "rect", x: 75, y: 175, width: 780, height: 615, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.34, endAt: 0.42 },
      { id: "s11d-sol-h", type: "text", text: "الحل الكامل خطوة بخطوة:", x: 830, y: 222, align: "right", dir: "rtl", fontSize: 24, bold: true, color: "#047857", startAt: 0.39, endAt: 0.45 },
      { id: "s11d-s1", type: "text", text: "1) cos(φ₀) = 150 / (220 × 1.8) = 150 / 396 = 0.379", x: 105, y: 288, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.44, endAt: 0.53 },
      { id: "s11d-s1b", type: "text", text: "   sin(φ₀) = √(1 - 0.379²) = 0.9255", x: 105, y: 338, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.51, endAt: 0.58 },
      { id: "s11d-s2", type: "text", text: "2) Iw = 1.8 × 0.379 = 0.682 A   |   Im = 1.8 × 0.9255 = 1.666 A", x: 105, y: 408, align: "left", dir: "ltr", fontSize: 18, mono: true, bold: true, color: "#0369a1", startAt: 0.57, endAt: 0.67 },
      { id: "s11d-s3", type: "text", text: "3) LV Side: Rc = 220² / 150 = 322.67 Ω", x: 105, y: 480, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.66, endAt: 0.74 },
      { id: "s11d-s3b", type: "text", text: "            Xm = 220 / 1.666 = 132.05 Ω", x: 105, y: 532, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.73, endAt: 0.80 },
      { id: "s11d-s4", type: "text", text: "4) Refer to HV Side (a² = 10² = 100):", x: 105, y: 605, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#be123c", startAt: 0.79, endAt: 0.86 },
      { id: "s11d-s4b", type: "formula", formula: "Rc_HV = 32,267 Ω   |   Xm_HV = 13,205 Ω", x: 105, y: 645, width: 715, height: 74, fontSize: 24, color: "#be123c", fillTint: "rgba(190,18,60,0.07)", startAt: 0.85, endAt: 0.96 },
      { id: "s11d-hl", type: "highlight", x: 105, y: 645, width: 715, height: 74, tint: "rgba(250, 204, 21, 0.22)", startAt: 0.94, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 12: LECTURE 4 - SHORT-CIRCUIT (SC) TEST (PDF pp. 33–36)
  // =========================================================================
  {
    id: "scene-12-sc-test",
    chapterId: "lecture-4",
    chapterTitle: "المحاضرة الرابعة: الدائرة القصيرة والمكافئة",
    title: "فحص الدائرة القصيرة (Short-Circuit Test) وتحليله",
    pdfPages: "صفحة ٣٣–٣٦ (المحاضرة ٤)",
    fallbackDurationSec: 28,
    narrationText:
      "وصلنا الآن إلى المحاضرة الرابعة: فحص الدائرة القصيرة Short Circuit Test. في هذا الفحص نعمل قصر على الملف الثانوي ذي الجهد المنخفض، ونطبق جهداً صغيراً على الابتدائي ذي الجهد العالي يكفي لمرور التيار المقنن Isc. ونظراً لصغر الجهد Vsc تكون مفاقيد القلب مهملة، فتعطينا قراءة الواطميتر Psc المفاقيد النحاسية عند الحمل الكامل مباشرة! ومنه نحسب الممانعة المكافئة Z01 وتساوي Vsc على Isc، والمقاومة R01 وتساوي Psc على Isc تربيع، والمفاعلة X01. كما نجد المفاقيد النحاسية عند أي حمل ونسبة الممانعة المئوية Z بالمئة. في المثال لمحولة ١٠ كيلوفولت أمبير: Vsc ٢٥ فولت و Isc ٢٠ أمبير و Psc ١٢٠ واط، نحصل على Z01 يساوي ١.٢٥ أوم، R01 يساوي ٠.٣ أوم، X01 يساوي ١.٢١٣ أوم، وعند نصف الحمل تهبط المفاقيد النحاسية إلى ٣٠ واط، ونسبة الممانعة ١٠ بالمئة.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "فحص الدائرة القصيرة (SC): قصر على الثانوي LV وجهد قليل V_sc على HV لتمرير التيار المقنن I_sc." },
      { start: 0.35, end: 0.68, text: "القوانين: Z₀₁ = V_sc / I_sc  |  R₀₁ = P_sc / I_sc²  |  X₀₁ = √(Z₀₁² - R₀₁²)  |  %Z = (V_sc/V_rated)×100." },
      { start: 0.68, end: 1.0, text: "مثال 10 kVA: Z₀₁=1.25Ω, R₀₁=0.3Ω, X₀₁=1.213Ω, نصف الحمل P_cu=30W, %Z=10%." },
    ],
    keyFormulas: [
      { title: "الممانعة والمقاومة المكافئة", expression: "Z₀₁ = V_sc / I_sc   |   R₀₁ = P_sc / I_sc²", note: "X₀₁ = √(Z₀₁² - R₀₁²)" },
      { title: "المفاقيد عند أي حمل", expression: "P_cu(load) = P_sc × (I / I_rated)²", note: "عند نصف الحمل تقل إلى الربع (1/4)" },
      { title: "الممانعة المئوية", expression: "%Z = (V_sc / V_rated) × 100%", note: "مثال: (25 / 250) × 100% = 10%" },
    ],
    elements: [
      { id: "s12-l", type: "text", text: "Lecture 4 · Short-Circuit Test (Pages 1–4)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#be123c", startAt: 0.02, endAt: 0.08 },
      { id: "s12-h1", type: "heading", text: "١١. فحص الدائرة القصيرة (Short-Circuit Test)", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Left Diagram: Figure 1 SC Test Setup (AC Supply + A + W + V + Shorted Secondary)
      { id: "s12-d-t", type: "text", text: "Figure 1: Short-Circuit Test Circuit", x: 400, y: 162, align: "center", dir: "ltr", fontSize: 20, bold: true, color: "#be123c", startAt: 0.12, endAt: 0.18 },
      { id: "s12-src", type: "circle", cx: 120, cy: 290, r: 28, fill: "rgba(2,132,199,0.08)", color: "#0369a1", startAt: 0.16, endAt: 0.21 },
      { id: "s12-srct", type: "text", text: "AC", x: 120, y: 297, align: "center", dir: "ltr", fontSize: 18, bold: true, color: "#0369a1", startAt: 0.19, endAt: 0.22 },
      // Top wire through Ammeter & Wattmeter
      { id: "s12-w1", type: "path", points: [{ x: 120, y: 262 }, { x: 120, y: 210 }, { x: 205, y: 210 }], arrowEnd: true, color: "#1e293b", liveEffect: "currentPulse", startAt: 0.21, endAt: 0.25 },
      { id: "s12-amm", type: "circle", cx: 230, cy: 210, r: 24, fill: "#ffffff", color: "#0369a1", startAt: 0.24, endAt: 0.28 },
      { id: "s12-ammt", type: "text", text: "A", x: 230, y: 218, align: "center", dir: "ltr", fontSize: 19, bold: true, color: "#0369a1", startAt: 0.26, endAt: 0.29 },
      { id: "s12-w2", type: "path", points: [{ x: 254, y: 210 }, { x: 305, y: 210 }], color: "#1e293b", startAt: 0.28, endAt: 0.30 },
      { id: "s12-watt", type: "rect", x: 305, y: 185, width: 65, height: 50, fill: "rgba(190,18,60,0.07)", color: "#be123c", startAt: 0.29, endAt: 0.33 },
      { id: "s12-wattt", type: "text", text: "W", x: 337, y: 218, align: "center", dir: "ltr", fontSize: 20, bold: true, color: "#be123c", startAt: 0.31, endAt: 0.34 },
      { id: "s12-w3", type: "path", points: [{ x: 370, y: 210 }, { x: 470, y: 210 }, { x: 470, y: 245 }], color: "#1e293b", startAt: 0.33, endAt: 0.37 },
      // Voltmeter across primary
      { id: "s12-vm-w", type: "path", points: [{ x: 415, y: 210 }, { x: 415, y: 266 }], color: "#047857", startAt: 0.35, endAt: 0.37 },
      { id: "s12-vm", type: "circle", cx: 415, cy: 290, r: 24, fill: "#ffffff", color: "#047857", startAt: 0.36, endAt: 0.40 },
      { id: "s12-vmt", type: "text", text: "V", x: 415, y: 298, align: "center", dir: "ltr", fontSize: 19, bold: true, color: "#047857", startAt: 0.38, endAt: 0.41 },
      { id: "s12-vm-w2", type: "path", points: [{ x: 415, y: 314 }, { x: 415, y: 380 }], color: "#047857", startAt: 0.39, endAt: 0.42 },

      // Transformer + Shorted Secondary
      { id: "s12-pcoil", type: "coil", x1: 470, y1: 245, x2: 470, y2: 345, turns: 5, amplitude: 16, side: -1, color: "#0369a1", startAt: 0.40, endAt: 0.45 },
      { id: "s12-core1", type: "path", points: [{ x: 496, y: 240 }, { x: 496, y: 350 }], color: "#1e293b", startAt: 0.43, endAt: 0.46 },
      { id: "s12-core2", type: "path", points: [{ x: 508, y: 240 }, { x: 508, y: 350 }], color: "#1e293b", startAt: 0.44, endAt: 0.47 },
      { id: "s12-scoil", type: "coil", x1: 534, y1: 245, x2: 534, y2: 345, turns: 4, amplitude: 16, side: 1, color: "#be123c", startAt: 0.45, endAt: 0.50 },
      // Short circuit wire on LV side!
      { id: "s12-short", type: "path", points: [{ x: 534, y: 245 }, { x: 645, y: 245 }, { x: 645, y: 345 }, { x: 534, y: 345 }], color: "#be123c", strokeWidth: 4, liveEffect: "currentPulse", startAt: 0.49, endAt: 0.55 },
      { id: "s12-short-lbl", type: "text", text: "Short-Circuited (LV)", x: 660, y: 300, align: "left", dir: "ltr", fontSize: 17, bold: true, color: "#be123c", startAt: 0.52, endAt: 0.57 },
      { id: "s12-ret", type: "path", points: [{ x: 470, y: 345 }, { x: 470, y: 380 }, { x: 120, y: 380 }, { x: 120, y: 318 }], color: "#1e293b", startAt: 0.46, endAt: 0.51 },

      // Right Side: SC Equations
      { id: "s12-note", type: "text", text: "• V_sc صغير جداً ⇐ مفاقيد القلب مهملة، و P_sc = المفاقيد النحاسية الكاملة", x: 1510, y: 185, align: "right", dir: "rtl", fontSize: 21, bold: true, color: "#be123c", startAt: 0.25, endAt: 0.38 },
      { id: "s12-f1", type: "formula", formula: "Z₀₁ = V_sc / I_sc     |     R₀₁ = P_sc / I_sc²", x: 860, y: 225, width: 655, height: 64, fontSize: 22, color: "#0369a1", fillTint: "rgba(2, 132, 199, 0.06)", startAt: 0.37, endAt: 0.49 },
      { id: "s12-f2", type: "formula", formula: "X₀₁ = √(Z₀₁² - R₀₁²)   [Ohms]", x: 860, y: 308, width: 655, height: 62, fontSize: 23, color: "#047857", fillTint: "rgba(4, 120, 87, 0.06)", startAt: 0.48, endAt: 0.59 },
      { id: "s12-f3", type: "formula", formula: "P_cu(load) = P_sc × (I / I_rated)²   |   %Z = (V_sc/V_rated)×100", x: 860, y: 388, width: 655, height: 62, fontSize: 19, color: "#be123c", fillTint: "rgba(190, 18, 60, 0.06)", startAt: 0.58, endAt: 0.69 },

      // Bottom Solved Example (PDF pp. 35–36)
      { id: "s12-ex-b", type: "rect", x: 80, y: 485, width: 1435, height: 325, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.66, endAt: 0.73 },
      { id: "s12-ex-h", type: "text", text: "مثال (ص ٣٥–٣٦): محولة 10 kVA, 500/250 V — فحص SC (على LV): V_sc=25V, I_sc=20A, P_sc=120W", x: 1490, y: 530, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#047857", startAt: 0.70, endAt: 0.79 },
      { id: "s12-ex-1", type: "text", text: "a) Z₀₁ = 25 / 20 = 1.25 Ω     |     R₀₁ = 120 / 20² = 0.3 Ω", x: 115, y: 590, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#1e293b", startAt: 0.78, endAt: 0.85 },
      { id: "s12-ex-2", type: "text", text: "   X₀₁ = √(1.25² - 0.3²) = √1.4725 = 1.213 Ω", x: 115, y: 642, align: "left", dir: "ltr", fontSize: 22, mono: true, color: "#0369a1", bold: true, startAt: 0.84, endAt: 0.90 },
      { id: "s12-ex-3", type: "text", text: "b) Half-load Cu loss (I = 10 A): P_cu = 120 × (10/20)² = 120 × 0.25 = 30 W", x: 115, y: 696, align: "left", dir: "ltr", fontSize: 21, mono: true, color: "#1e293b", startAt: 0.89, endAt: 0.94 },
      { id: "s12-ex-4", type: "text", text: "c) Percentage Impedance: %Z = (25 / 250) × 100% = 10%", x: 115, y: 752, align: "left", dir: "ltr", fontSize: 22, mono: true, bold: true, color: "#be123c", startAt: 0.93, endAt: 0.98 },
      { id: "s12-hl", type: "highlight", x: 110, y: 724, width: 790, height: 40, tint: "rgba(250, 204, 21, 0.25)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 13: COMBINED OC + SC EFFICIENCY PROBLEMS (PDF pp. 36–39)
  // =========================================================================
  {
    id: "scene-13-combined-eff",
    chapterId: "lecture-4",
    chapterTitle: "المحاضرة الرابعة: الدائرة القصيرة والمكافئة",
    title: "حساب بارامترات الدائرة والكفاءة من فحصي (OC + SC)",
    pdfPages: "صفحة ٣٦–٣٩",
    fallbackDurationSec: 27,
    narrationText:
      "بدمج فحصي الدائرة المفتوحة والدائرة القصيرة نستخرج كل بارامترات الدائرة المكافئة ونحسب الكفاءة عند أي حمل. في المسألة الأولى لمحولة ١٠ كيلوفولت أمبير: من فحص الدائرة المفتوحة نجد مقاومة القلب R0 تساوي ٧٨١.٢٥ أوم ومفاعلة التمغنط X0 تساوي ١٧٠.٦٥ أوم. ومن فحص الدائرة القصيرة نجد Z01 تساوي ٠.٥ أوم و R01 تساوي ٠.٠٧٥ أوم و X01 تساوي ٠.٤٩٤ أوم. وعند الحمل الكامل بعامل قدرة ٠.٨ تكون القدرة الخارجة ٨٠٠٠ واط والمفاقيد الكلية ٢٠٠ واط فالكفاءة ٩٧.٥٦ بالمئة. وفي المسألة الثانية لمحولة ١٠٠ كيلوفولت أمبير: الكفاءة عند الحمل الكامل ٩٧.٢١ بالمئة، وترتفع عند نصف الحمل إلى ٩٧.٦٨ بالمئة لأن المفاقيد النحاسية تهبط إلى الربع.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "مسألة ١ (10 kVA): استخراج R₀=781.25Ω, X₀=170.65Ω من OC و R₀₁=0.075Ω, X₀₁=0.494Ω من SC." },
      { start: 0.35, end: 0.68, text: "كفاءة 10 kVA عند الحمل الكامل (0.8 pf): Pout = 8000 W, Losses = 200 W ⇐ η = 97.56%." },
      { start: 0.68, end: 1.0, text: "مسألة ٢ (100 kVA): الكفاءة عند الحمل الكامل 97.21% وعند نصف الحمل 97.68%." },
    ],
    keyFormulas: [
      { title: "من فحص OC", expression: "R₀ = 781.25 Ω   |   X₀ = 170.65 Ω", note: "I_w = 0.32 A, I_μ = 1.465 A" },
      { title: "من فحص SC", expression: "R₀₁ = 0.075 Ω   |   X₀₁ = 0.494 Ω", note: "Z₀₁ = 0.5 Ω" },
      { title: "كفاءة 100 kVA", expression: "Full: 97.21%   →   Half: 97.68%", note: "P_cu(half) = 1.8 × 0.25 = 0.45 kW" },
    ],
    elements: [
      { id: "s13-l", type: "text", text: "Lecture 4 · Combined OC + SC Efficiency (Pages 4–7)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#be123c", startAt: 0.02, endAt: 0.08 },
      { id: "s13-h1", type: "heading", text: "١٢. الكفاءة والبارامترات من فحصي (OC + SC)", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Right Panel: Problem 1 (10 kVA, 500/250V)
      { id: "s13-p1-b", type: "rect", x: 815, y: 170, width: 705, height: 635, fill: "rgba(2, 132, 199, 0.04)", color: "#0369a1", startAt: 0.13, endAt: 0.20 },
      { id: "s13-p1-h", type: "text", text: "مسألة ١ (ص ٣٧–٣٨): 10 kVA, 500/250V (فحوصات LV)", x: 1495, y: 215, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.17, endAt: 0.24 },
      { id: "s13-p1-g1", type: "text", text: "OC: V₀=250V, I₀=1.5A, W₀=80W  |  SC: Vsc=20V, Isc=40A, Wsc=120W", x: 838, y: 265, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.23, endAt: 0.30 },
      { id: "s13-p1-oc1", type: "text", text: "From OC: Iw = 80/250 = 0.32 A   |   Iμ = √(1.5²-0.32²) = 1.465 A", x: 838, y: 325, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.29, endAt: 0.36 },
      { id: "s13-p1-oc2", type: "text", text: "R₀ = 250 / 0.32 = 781.25 Ω     |   X₀ = 250 / 1.465 = 170.65 Ω", x: 838, y: 375, align: "left", dir: "ltr", fontSize: 17, mono: true, bold: true, color: "#0369a1", startAt: 0.35, endAt: 0.42 },

      { id: "s13-p1-sc1", type: "text", text: "From SC: Z₀₁ = 20/40 = 0.5 Ω   |   R₀₁ = 120/40² = 0.075 Ω", x: 838, y: 445, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.41, endAt: 0.48 },
      { id: "s13-p1-sc2", type: "text", text: "X₀₁ = √(0.5² - 0.075²) = 0.494 Ω", x: 838, y: 495, align: "left", dir: "ltr", fontSize: 18, mono: true, bold: true, color: "#047857", startAt: 0.47, endAt: 0.53 },

      { id: "s13-p1-ef1", type: "text", text: "b) Efficiency at Full Load, 0.8 pf:", x: 838, y: 565, align: "left", dir: "ltr", fontSize: 19, mono: true, bold: true, color: "#be123c", startAt: 0.52, endAt: 0.58 },
      { id: "s13-p1-ef2", type: "text", text: "P_out = 10,000 × 0.8 = 8,000 W   |   Losses = 80 + 120 = 200 W", x: 838, y: 615, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.57, endAt: 0.63 },
      { id: "s13-p1-ef3", type: "formula", formula: "η = (8000 / 8200) × 100% = 97.56%", x: 850, y: 655, width: 635, height: 68, fontSize: 25, color: "#be123c", fillTint: "rgba(190,18,60,0.06)", startAt: 0.62, endAt: 0.69 },

      // Left Panel: Problem 2 (100 kVA, 6600/400V)
      { id: "s13-p2-b", type: "rect", x: 75, y: 170, width: 705, height: 635, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.66, endAt: 0.73 },
      { id: "s13-p2-h", type: "text", text: "مسألة ٢ (ص ٣٨–٣٩): 100 kVA, 6600/400V (0.8 pf lag)", x: 755, y: 215, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#047857", startAt: 0.69, endAt: 0.75 },
      { id: "s13-p2-g", type: "text", text: "Core Loss P₀ = 0.5 kW   |   Full-Load Cu Loss Psc = 1.8 kW", x: 100, y: 270, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#1e293b", startAt: 0.74, endAt: 0.79 },

      { id: "s13-p2-a1", type: "text", text: "a) Full Load (100%):", x: 100, y: 340, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#0369a1", startAt: 0.78, endAt: 0.82 },
      { id: "s13-p2-a2", type: "text", text: "P_out = 100 × 0.8 = 80 kW  |  Total loss = 0.5 + 1.8 = 2.3 kW", x: 100, y: 385, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.81, endAt: 0.85 },
      { id: "s13-p2-a3", type: "text", text: "η_full = (80 / 82.3) × 100% = 97.21%", x: 100, y: 432, align: "left", dir: "ltr", fontSize: 22, mono: true, bold: true, color: "#0369a1", startAt: 0.84, endAt: 0.88 },

      { id: "s13-p2-b1", type: "text", text: "b) Half Load (50%):", x: 100, y: 505, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.87, endAt: 0.90 },
      { id: "s13-p2-b2", type: "text", text: "P_out = 100 × 0.5 × 0.8 = 40 kW", x: 100, y: 550, align: "left", dir: "ltr", fontSize: 18, mono: true, color: "#1e293b", startAt: 0.89, endAt: 0.92 },
      { id: "s13-p2-b3", type: "text", text: "P_cu(half) = 1.8 × (0.5)² = 0.45 kW  ⇒  Total loss = 0.95 kW", x: 100, y: 595, align: "left", dir: "ltr", fontSize: 17, mono: true, color: "#1e293b", startAt: 0.91, endAt: 0.95 },
      { id: "s13-p2-b4", type: "formula", formula: "η_half = (40 / 40.95) × 100% = 97.68%", x: 110, y: 655, width: 635, height: 68, fontSize: 24, color: "#047857", fillTint: "rgba(4,120,87,0.08)", startAt: 0.94, endAt: 0.98 },
      { id: "s13-hl", type: "highlight", x: 110, y: 655, width: 635, height: 68, tint: "rgba(250, 204, 21, 0.22)", startAt: 0.96, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 14: EXACT & APPROXIMATE EQUIVALENT CIRCUIT + REFERRAL (PDF pp. 39–43)
  // =========================================================================
  {
    id: "scene-14-eq-circuit",
    chapterId: "lecture-4",
    chapterTitle: "المحاضرة الرابعة: الدائرة القصيرة والمكافئة",
    title: "الدائرة المكافئة الدقيقة والتقريبية وقوانين النسب",
    pdfPages: "صفحة ٣٩–٤٣",
    fallbackDurationSec: 27,
    narrationText:
      "لتحليل المحولة بسهولة، نرسم الدائرة المكافئة وننقل جميع المقاومات والمفاعلات إلى جهة واحدة فنلغي القلب المثالي. في الدائرة المكافئة التقريبية الموضحة في الشكل ٣، نهمل هبوط الجهد الصغير عبر الممانعة الابتدائية وننقل فرع التمغنط R0 و X0 إلى أطراف المصدر مباشرة، فتُجمع المقاومات R01 يساوي R1 زائداً R2 فتحه، و X01 يساوي X1 زائداً X2 فتحه. عند النقل إلى الابتدائي نقسم الممانعات على مربع نسبة التحويل a تربيع، وعند النقل إلى الثانوي نضرب في a تربيع. في المثال التطبيقي لمحولة ٣٠ كيلوفولت أمبير: الممانعة المكافئة تساوي ١٥ أوم من جهة الجهد العالي، و ٠.٠٣٧٤ أوم من جهة الجهد المنخفض.",
    subtitles: [
      { start: 0.0, end: 0.38, text: "الدائرة المكافئة التقريبية: ننقل فرع التمغنط R₀, X₀ للمصدر ونجمع R₀₁ = R₁ + R'₂ و X₀₁ = X₁ + X'₂." },
      { start: 0.38, end: 0.72, text: "قوانين النقل: للابتدائي (R'₂ = R₂/a², X'₂ = X₂/a²) — للثانوي (R'₁ = a²R₁, X'₁ = a²X₁)." },
      { start: 0.72, end: 1.0, text: "مثال 30 kVA: جهة الجهد العالي Z₀₁ = 15 Ω | جهة الجهد المنخفض Z₀₂ = 0.0374 Ω." },
    ],
    keyFormulas: [
      { title: "النقل إلى الابتدائي", expression: "V'₂ = V₂/a  |  I'₂ = aI₂  |  R'₂ = R₂/a²", note: "حيث a = N₁/N₂" },
      { title: "النقل إلى الثانوي", expression: "V'₁ = aV₁  |  I'₁ = I₁/a  |  R'₁ = a²R₁", note: "X'₁ = a²X₁" },
      { title: "مثال 30 kVA (ص ٤٢–٤٣)", expression: "Z₀₁(HV) = 15 Ω   |   Z₀₂(LV) = 0.0374 Ω", note: "R₀₁=14.1Ω, X₀₁=5.02Ω" },
    ],
    elements: [
      { id: "s14-l", type: "text", text: "Lecture 4 · Equivalent Circuit & Referral (Pages 7–11)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#be123c", startAt: 0.02, endAt: 0.08 },
      { id: "s14-h1", type: "heading", text: "١٣. الدائرة المكافئة التقريبية وقوانين النقل", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Top Left: Fig 3 Approximate Equivalent Circuit
      { id: "s14-f3t", type: "text", text: "Fig. 3: Approximate Equivalent Circuit (Referred to Primary)", x: 430, y: 162, align: "center", dir: "ltr", fontSize: 20, bold: true, color: "#0369a1", startAt: 0.12, endAt: 0.18 },
      { id: "s14-in", type: "path", points: [{ x: 85, y: 230 }, { x: 350, y: 230 }], arrowEnd: true, color: "#1e293b", liveEffect: "currentPulse", startAt: 0.17, endAt: 0.22 },
      // Shunt R0, X0 at source
      { id: "s14-r0p", type: "path", points: [{ x: 185, y: 230 }, { x: 185, y: 265 }], color: "#b45309", startAt: 0.21, endAt: 0.24 },
      { id: "s14-r0", type: "resistor", x1: 185, y1: 265, x2: 185, y2: 345, peaks: 4, amplitude: 10, color: "#b45309", startAt: 0.23, endAt: 0.28 },
      { id: "s14-x0p", type: "path", points: [{ x: 265, y: 230 }, { x: 265, y: 265 }], color: "#047857", startAt: 0.25, endAt: 0.28 },
      { id: "s14-x0", type: "coil", x1: 265, y1: 265, x2: 265, y2: 345, turns: 4, amplitude: 12, side: 1, color: "#047857", startAt: 0.27, endAt: 0.32 },
      { id: "s14-shb", type: "path", points: [{ x: 185, y: 345 }, { x: 185, y: 380 }, { x: 265, y: 380 }, { x: 265, y: 345 }], color: "#1e293b", startAt: 0.31, endAt: 0.34 },

      // Series R01 & X01
      { id: "s14-r01", type: "resistor", x1: 350, y1: 230, x2: 495, y2: 230, peaks: 5, amplitude: 12, color: "#be123c", startAt: 0.33, endAt: 0.40 },
      { id: "s14-x01", type: "coil", x1: 495, y1: 230, x2: 645, y2: 230, turns: 5, amplitude: 15, side: -1, color: "#0369a1", startAt: 0.39, endAt: 0.46 },
      { id: "s14-out1", type: "path", points: [{ x: 645, y: 230 }, { x: 750, y: 230 }], arrowEnd: true, color: "#1e293b", liveEffect: "currentPulse", startAt: 0.45, endAt: 0.49 },
      { id: "s14-out2", type: "path", points: [{ x: 85, y: 380 }, { x: 750, y: 380 }], color: "#1e293b", startAt: 0.47, endAt: 0.51 },
      { id: "s14-lbl", type: "text", text: "V₁   R₀  X₀      R₀₁ = R₁ + R'₂       X₀₁ = X₁ + X'₂      V'₂", x: 90, y: 418, align: "left", dir: "ltr", fontSize: 16, mono: true, bold: true, color: "#1e293b", startAt: 0.49, endAt: 0.55 },

      // Right Panel: Referral Table (PDF pp. 41–42)
      {
        id: "s14-tbl",
        type: "table",
        x: 840,
        y: 175,
        colWidths: [330, 345],
        rowHeight: 52,
        dir: "ltr",
        rows: [
          ["Referred to Primary", "Referred to Secondary"],
          ["E'₂ = E₂ / a", "E'₁ = a E₁"],
          ["V'₂ = V₂ / a", "V'₁ = a V₁"],
          ["I'₂ = a I₂", "I'₁ = I₁ / a"],
          ["R'₂ = R₂ / a²  |  X'₂ = X₂ / a²", "R'₁ = a² R₁  |  X'₁ = a² X₁"],
        ],
        color: "#0369a1",
        startAt: 0.50,
        endAt: 0.74,
      },

      // Bottom Example (PDF pp. 42–43): 30 kVA, 2400/120V
      { id: "s14-ex-b", type: "rect", x: 80, y: 475, width: 1435, height: 320, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.72, endAt: 0.79 },
      { id: "s14-ex-h", type: "text", text: "مثال (ص ٤٢–٤٣): محولة 30 kVA, 2400/120 V — R₁=0.1Ω, X₁=0.22Ω, R₂=0.035Ω, X₂=0.012Ω (k = 120/2400 = 1/20)", x: 1490, y: 520, align: "right", dir: "rtl", fontSize: 20, bold: true, color: "#047857", startAt: 0.76, endAt: 0.84 },
      { id: "s14-ex-1", type: "text", text: "1) HV Side: R₀₁ = 0.1 + 0.035/(1/20)² = 14.1 Ω   |   X₀₁ = 0.22 + 0.012/(1/20)² = 5.02 Ω", x: 115, y: 585, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.83, endAt: 0.89 },
      { id: "s14-ex-2", type: "text", text: "            Z₀₁ = √(14.1² + 5.02²) = 15 Ω", x: 115, y: 632, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#0369a1", startAt: 0.87, endAt: 0.92 },
      { id: "s14-ex-3", type: "text", text: "2) LV Side: R₀₂ = 0.035 + (1/20)²×0.1 = 0.03525 Ω   |   X₀₂ = 0.0125 Ω   ⇒   Z₀₂ = 0.0374 Ω", x: 115, y: 705, align: "left", dir: "ltr", fontSize: 19, mono: true, bold: true, color: "#be123c", startAt: 0.91, endAt: 0.98 },
      { id: "s14-hl", type: "highlight", x: 110, y: 678, width: 1220, height: 38, tint: "rgba(250, 204, 21, 0.24)", startAt: 0.95, endAt: 0.99 },
    ],
  },

  // =========================================================================
  // SCENE 15: FINAL COMPREHENSIVE LOAD CIRCUIT EXAMPLE (PDF pp. 43–45)
  // =========================================================================
  {
    id: "scene-15-final-example",
    chapterId: "lecture-4",
    chapterTitle: "المحاضرة الرابعة: الدائرة القصيرة والمكافئة",
    title: "المسألة الشاملة للدائرة المكافئة تحت الحمل",
    pdfPages: "صفحة ٤٣–٤٥ (نهاية المحاضرة ٤)",
    fallbackDurationSec: 30,
    narrationText:
      "نختم المحاضرة الرابعة بالمسألة الشاملة للدائرة المكافئة تحت الحمل. محولة أحادية الطور ٢٤٠ على ٢٤٠٠ فولت، تغذي حملاً ٤٠٠ زائداً j200 أوم. أولاً ننقل ممانعة الحمل إلى جهة الابتدائي فتصبح Z'L تساوي ٤ زائداً j2 أوم لأن k يساوي ١٠. وبجمعها مع ممانعة المحولة نحصل على التيار الثانوي المنقول I'2 يساوي ٤٧.٤١٢ بزاوية سالب ٣٢.٩ درجة أمبير، والجهد على أطراف الثانوي المنقول V'2 يساوي ٢١٢.٠٣ فولت. ثم نحسب تيار اللاحمل I0 فيكون ٠.٤ ناقص j0.8 أمبير، وبجمعه اتجاهياً مع I'2 نحصل على التيار الابتدائي I1 ويساوي ٤٨.١٧٨ بزاوية سالب ٣٣.٤٤ درجة أمبير. ومنه عامل القدرة ٠.٨٣٤ متأخر، والقدرة الخارجة ٨.٩٩ كيلواط، والقدرة الداخلة ٩.٦٥ كيلواط.",
    subtitles: [
      { start: 0.0, end: 0.35, text: "نقل الحمل للابتدائي: k = 2400/240 = 10 ⇐ Z'L = (400+j200)/(0.1)² = 4 + j2 Ω." },
      { start: 0.35, end: 0.70, text: "تيار الحمل المنقول I'₂ = 47.412∠-32.9° A، والجهد الثانوي V'₂ = 212.03 V." },
      { start: 0.70, end: 1.0, text: "I₁ = I₀ + I'₂ = 48.178∠-33.44° A  |  pf = 0.834 lag  |  P_out = 8.99 kW  |  P_in = 9.65 kW." },
    ],
    keyFormulas: [
      { title: "الحمل المنقول للابتدائي", expression: "Z'_L = 4 + j2 Ω", note: "Z_L / k² (حيث نسبة التحويل 0.1)" },
      { title: "التيار والجهد", expression: "V'₂ = 212.03 V  |  I₁ = 48.178∠-33.44° A", note: "pf = cos(33.44°) = 0.834 lagging" },
      { title: "القدرة الخارجة والداخلة", expression: "P_out = 8.99 kW   |   P_in = 9.65 kW", note: "تم إتمام المنهج حتى نهاية المحاضرة ٤" },
    ],
    elements: [
      { id: "s15-l", type: "text", text: "Lecture 4 · Full Load Circuit Example (Pages 11–13)", x: 75, y: 72, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#be123c", startAt: 0.02, endAt: 0.08 },
      { id: "s15-h1", type: "heading", text: "١٤. المسألة الشاملة للدائرة المكافئة تحت الحمل", x: 1520, y: 78, align: "right", dir: "rtl", fontSize: 38, color: "#1e293b", underline: true, startAt: 0.04, endAt: 0.14 },

      // Top Left: Circuit Diagram with numerical values (PDF p. 44)
      { id: "s15-v1t", type: "text", text: "240 V", x: 85, y: 295, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#0369a1", startAt: 0.12, endAt: 0.17 },
      { id: "s15-in", type: "path", points: [{ x: 135, y: 210 }, { x: 355, y: 210 }], arrowEnd: true, color: "#1e293b", liveEffect: "currentPulse", startAt: 0.16, endAt: 0.21 },
      { id: "s15-r0p", type: "path", points: [{ x: 195, y: 210 }, { x: 195, y: 245 }], color: "#b45309", startAt: 0.20, endAt: 0.22 },
      { id: "s15-r0", type: "resistor", x1: 195, y1: 245, x2: 195, y2: 325, peaks: 4, amplitude: 9, color: "#b45309", startAt: 0.22, endAt: 0.26 },
      { id: "s15-x0p", type: "path", points: [{ x: 270, y: 210 }, { x: 270, y: 245 }], color: "#047857", startAt: 0.24, endAt: 0.27 },
      { id: "s15-x0", type: "coil", x1: 270, y1: 245, x2: 270, y2: 325, turns: 4, amplitude: 11, side: 1, color: "#047857", startAt: 0.26, endAt: 0.30 },
      { id: "s15-shb", type: "path", points: [{ x: 195, y: 325 }, { x: 195, y: 360 }, { x: 270, y: 360 }, { x: 270, y: 325 }], color: "#1e293b", startAt: 0.29, endAt: 0.32 },
      { id: "s15-r01", type: "resistor", x1: 355, y1: 210, x2: 475, y2: 210, peaks: 4, amplitude: 11, color: "#be123c", startAt: 0.31, endAt: 0.36 },
      { id: "s15-x01", type: "coil", x1: 475, y1: 210, x2: 600, y2: 210, turns: 4, amplitude: 13, side: -1, color: "#0369a1", startAt: 0.35, endAt: 0.40 },
      // Load impedance Z'L = 4 + j2
      { id: "s15-ld1", type: "path", points: [{ x: 600, y: 210 }, { x: 700, y: 210 }, { x: 700, y: 235 }], arrowEnd: true, color: "#1e293b", liveEffect: "currentPulse", startAt: 0.39, endAt: 0.43 },
      { id: "s15-rl", type: "resistor", x1: 700, y1: 235, x2: 700, y2: 295, peaks: 3, amplitude: 9, color: "#be123c", startAt: 0.42, endAt: 0.46 },
      { id: "s15-xl", type: "coil", x1: 700, y1: 295, x2: 700, y2: 345, turns: 3, amplitude: 10, side: 1, color: "#0369a1", startAt: 0.45, endAt: 0.49 },
      { id: "s15-bot", type: "path", points: [{ x: 700, y: 345 }, { x: 700, y: 360 }, { x: 135, y: 360 }], color: "#1e293b", startAt: 0.48, endAt: 0.52 },
      { id: "s15-clbl", type: "text", text: "600Ω  j300Ω     0.25Ω   j0.75Ω      4Ω + j2Ω", x: 170, y: 392, align: "left", dir: "ltr", fontSize: 16, mono: true, bold: true, color: "#1e293b", startAt: 0.49, endAt: 0.55 },

      // Right Column: Problem & Steps 1-2
      { id: "s15-prob", type: "text", text: "محولة 240/2400V بتردد 50Hz، تغذي حملاً ZL = 400 + j200 Ω:", x: 1515, y: 182, align: "right", dir: "rtl", fontSize: 22, bold: true, color: "#0369a1", startAt: 0.15, endAt: 0.25 },
      { id: "s15-s1", type: "text", text: "Z'_L = (400 + j200) / (0.1)² = 4 + j2 Ω", x: 830, y: 238, align: "left", dir: "ltr", fontSize: 20, mono: true, bold: true, color: "#047857", startAt: 0.28, endAt: 0.37 },
      { id: "s15-s2", type: "text", text: "Z'_L + Z₀₁ = 4.25 + j2.75 = 5.062∠32.9° Ω", x: 830, y: 288, align: "left", dir: "ltr", fontSize: 19, mono: true, color: "#1e293b", startAt: 0.36, endAt: 0.44 },
      { id: "s15-s3", type: "text", text: "I'₂ = 240∠0° / 5.062∠32.9° = 47.412∠-32.9° A = 39.8 - j25.75 A", x: 830, y: 338, align: "left", dir: "ltr", fontSize: 18, mono: true, bold: true, color: "#0369a1", startAt: 0.43, endAt: 0.53 },
      { id: "s15-s4", type: "formula", formula: "1) V'₂ = I'₂ × Z'_L = 47.412 × √(4²+2²) = 212.03 V", x: 830, y: 375, width: 685, height: 64, fontSize: 19, color: "#be123c", fillTint: "rgba(190,18,60,0.06)", startAt: 0.52, endAt: 0.62 },

      // Bottom Full-Width Results (Steps 2-5)
      { id: "s15-res-b", type: "rect", x: 75, y: 465, width: 1445, height: 335, fill: "rgba(4, 120, 87, 0.04)", color: "#047857", startAt: 0.60, endAt: 0.67 },
      { id: "s15-r1", type: "text", text: "2) No-load current: Iw = 240/600 = 0.4 A,  Iμ = 240/300 = 0.8 A  ⇒  I₀ = 0.4 - j0.8 A", x: 105, y: 520, align: "left", dir: "ltr", fontSize: 20, mono: true, color: "#1e293b", startAt: 0.65, endAt: 0.74 },
      { id: "s15-r2", type: "text", text: "   Primary current: I₁ = I₀ + I'₂ = 40.2 - j26.55 = 48.178∠-33.44° A", x: 105, y: 575, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#0369a1", startAt: 0.73, endAt: 0.82 },
      { id: "s15-r3", type: "text", text: "3) Primary Power Factor:  pf = cos(33.44°) = 0.834 lagging", x: 105, y: 635, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#b45309", startAt: 0.81, endAt: 0.88 },
      { id: "s15-r4", type: "text", text: "4) Power Output: P_out = I'₂² × R'_L = 47.412² × 4 = 8.99 kW", x: 105, y: 695, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#047857", startAt: 0.87, endAt: 0.93 },
      { id: "s15-r5", type: "text", text: "5) Power Input:  P_in  = V₁ × I₁ × cos(φ₁) = 240 × 48.178 × 0.834 = 9.65 kW", x: 105, y: 755, align: "left", dir: "ltr", fontSize: 21, mono: true, bold: true, color: "#be123c", startAt: 0.92, endAt: 0.98 },
      { id: "s15-hl", type: "highlight", x: 100, y: 668, width: 830, height: 102, tint: "rgba(250, 204, 21, 0.22)", startAt: 0.95, endAt: 0.99 },
    ],
  },
];
