import { FormEvent, useEffect, useRef, useState } from "react";
import { BookOpen, ShieldCheck, Camera, CameraOff, LogOut, ExternalLink, AlertTriangle, Wifi, WifiOff, GraduationCap, LockKeyhole, ClipboardCheck } from "lucide-react";

type Session = { accessToken: string; role: "student" | "teacher"; displayName: string; examUrl?: string; examTitle?: string; expiresAt?: string };
type Health = { ok: boolean; service?: string; version?: string };

const API_BASE = (import.meta.env.VITE_EXAM_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";
const PLATFORM_URL = (import.meta.env.VITE_EXAM_PLATFORM_URL as string | undefined) ?? "";

async function api<T>(path: string, token?: string, body?: unknown): Promise<T> {
  const response = await fetch(`${API_BASE}/api${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : `تعذر إكمال الطلب (HTTP ${response.status}).`);
  return data as T;
}

export default function ExamApp() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [health, setHealth] = useState<"checking" | "online" | "offline">("checking");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [consent, setConsent] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!API_BASE) { setHealth("offline"); return; }
    api<Health>("/health").then((h) => setHealth(h.ok ? "online" : "offline")).catch(() => setHealth("offline"));
  }, []);

  useEffect(() => () => streamRef.current?.getTracks().forEach((track) => track.stop()), []);

  async function signIn(event: FormEvent) {
    event.preventDefault(); setError(""); setBusy(true);
    if (!API_BASE) { setError("لم يتم ربط خادم الامتحانات بعد. لا يمكن التحقق من الحسابات بأمان من صفحة GitHub Pages وحدها."); setBusy(false); return; }
    try {
      const result = await api<Session>("/auth/login", undefined, { username: username.trim(), password });
      if (!result.accessToken || !["student", "teacher"].includes(result.role)) throw new Error("استجابة تسجيل الدخول غير مكتملة من الخادم.");
      setSession(result); setPassword("");
    } catch (e) { setError(e instanceof Error ? e.message : "فشل تسجيل الدخول."); }
    finally { setBusy(false); }
  }

  async function startCamera() {
    setError("");
    if (!consent) { setError("يرجى الموافقة على استخدام الكاميرا قبل تشغيلها."); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch { setError("لم يتم منح إذن الكاميرا. يمكنك السماح بها من إعدادات المتصفح ثم المحاولة مجدداً."); }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null; setCameraOn(false);
    if (videoRef.current) videoRef.current.srcObject = null;
  }

  function signOut() { stopCamera(); setSession(null); setConsent(false); setError(""); }

  const examUrl = session?.examUrl || PLATFORM_URL;
  const safeExamUrl = (() => { try { const u = new URL(examUrl); return u.protocol === "https:" ? u.href : ""; } catch { return ""; } })();

  return <div className="exam-shell">
    <header className="topbar">
      <a className="brand" href="./" aria-label="الرئيسية"><span className="brand-mark">T</span><span>TEaG3 <b>EXAM</b></span></a>
      <div className="topbar-right"><span className={`status ${health}`}><i />{health === "online" ? "الخادم متصل" : health === "checking" ? "جارٍ فحص الخادم" : "الخادم غير مربوط"}</span>{session && <button className="quiet-btn" onClick={signOut}><LogOut size={16}/> خروج</button>}</div>
    </header>
    <main className="main-wrap">
      <section className="intro">
        <div className="eyebrow"><ShieldCheck size={16}/> بوابة الاختبارات الإلكترونية</div>
        <h1>اختباراتك، <span>بتركيز وأمان.</span></h1>
        <p>بيئة موحدة لدخول الطلبة وإدارة جلسات الامتحان ومتابعة حالة الاختبار.</p>
      </section>

      {!session ? <section className="login-layout">
        <div className="feature-panel">
          <div className="feature-icon"><GraduationCap size={28}/></div>
          <h2>منصة الامتحانات TEaG3</h2>
          <p>سجّل الدخول ببيانات الحساب التي يصدرها مسؤول النظام. صلاحيات الطالب والأستاذ تُحدد من الخادم، ولا تُخزن كلمات المرور في ملفات الموقع.</p>
          <ul><li><ShieldCheck size={17}/> جلسات دخول موثقة من الخادم</li><li><ClipboardCheck size={17}/> ربط الامتحان بالحساب والصلاحية</li><li><Camera size={17}/> إذن كاميرا واضح وبموافقة المستخدم</li></ul>
        </div>
        <form className="login-card" onSubmit={signIn}>
          <div className="card-heading"><div><LockKeyhole size={20}/></div><section><h2>تسجيل الدخول</h2><p>أدخل بيانات حسابك للمتابعة</p></section></div>
          <label htmlFor="username">اسم المستخدم</label>
          <input id="username" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="أدخل اسم المستخدم" required />
          <label htmlFor="password">كلمة المرور</label>
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="أدخل كلمة المرور" required />
          {error && <div className="alert"><AlertTriangle size={17}/>{error}</div>}
          {!API_BASE && <div className="setup-note">الواجهة جاهزة، لكن تسجيل الدخول متوقف حتى إعداد عنوان API آمن وربطه بخدمة المصادقة.</div>}
          <button className="primary-btn" disabled={busy || !API_BASE}>{busy ? "جارٍ التحقق..." : "دخول آمن"}</button>
          <p className="privacy-note">لا تشارك كلمة المرور مع أي شخص. لن يتم طلب الكاميرا قبل موافقتك.</p>
        </form>
      </section> : <section className="session-layout">
        <div className="session-card">
          <div className="welcome"><div className="avatar">{session.role === "teacher" ? "أ" : "ط"}</div><div><span>مرحباً بك</span><h2>{session.displayName}</h2></div><span className="role-tag">{session.role === "teacher" ? "أستاذ" : "طالب"}</span></div>
          <div className="session-info"><span>الاختبار المتاح</span><strong>{session.examTitle || "الامتحان المحدد من إدارة المنصة"}</strong></div>
          <label className="consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> أوافق على تشغيل الكاميرا أثناء جلسة الاختبار وفق تعليمات الأستاذ وسياسة الخصوصية.</label>
          <div className="camera-actions">{cameraOn ? <button className="secondary-btn" onClick={stopCamera}><CameraOff size={17}/> إيقاف الكاميرا</button> : <button className="secondary-btn" onClick={startCamera}><Camera size={17}/> اختبار الكاميرا</button>}</div>
          {cameraOn && <video className="camera-preview" ref={videoRef} autoPlay muted playsInline />}
          {error && <div className="alert"><AlertTriangle size={17}/>{error}</div>}
          {safeExamUrl ? (consent && cameraOn ? <a className="primary-btn launch-btn" href={safeExamUrl} target="_blank" rel="noopener noreferrer">فتح الامتحان <ExternalLink size={17}/></a> : <div className="setup-note">لتأكيد جاهزية الجلسة، وافق على سياسة الكاميرا وشغّل معاينة الكاميرا أولاً.</div>) : <div className="setup-note">لم يرسل الخادم رابط امتحان HTTPS صالحاً لهذا الحساب. راجع مسؤول المنصة.</div>}
          <button className="text-btn" onClick={signOut}>تسجيل الخروج وإنهاء الجلسة</button>
        </div>
      </section>}
      <section className="trust-row"><div><ShieldCheck size={18}/><span>حماية الحسابات من جهة الخادم</span></div><div><Wifi size={18}/><span>اتصال مشفر HTTPS</span></div><div><BookOpen size={18}/><span>واجهة عربية متجاوبة</span></div></section>
      <footer>© {new Date().getFullYear()} TEaG3 · نظام الامتحانات</footer>
    </main>
  </div>;
}
