import { FormEvent, useEffect, useMemo, useState } from "react";
import { BookOpen, ShieldCheck, GraduationCap, UserRound, LogOut, Wifi, WifiOff, ClipboardList, Users, Clock3, Award, ExternalLink, PlusCircle, RefreshCw, LockKeyhole, CheckCircle2, AlertCircle } from "lucide-react";

type Role = "student" | "teacher";
type Exam = { id: string; title: string; description?: string; durationMinutes: number; totalMarks: number; status: "draft" | "published" | "closed"; examUrl?: string | null; startsAt?: string | null; endsAt?: string | null };
type Student = { username: string; displayName: string; lastLoginAt?: string | null; active: boolean };
type Session = { accessToken: string; userId: string; username: string; role: Role; displayName: string; expiresAt: string; activeExam?: Exam | null };
type Dashboard = { students: Student[]; exams: Exam[] };

const API_BASE = "https://eyczpvivvmumliptmqbl.supabase.co/functions/v1/exam-api";
const PUBLIC_KEY = "sb_publishable_R07uO7aqglZXHqM4ZH9pMg_7mLwBETa";

async function api<T>(path: string, token?: string, body?: unknown): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", apikey: PUBLIC_KEY, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : `تعذر إكمال الطلب (HTTP ${response.status}).`);
  return data as T;
}

export default function ExamApp() {
  const [tab, setTab] = useState<Role>("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [health, setHealth] = useState<"checking" | "online" | "offline">("checking");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState("الاتصالات الرقمية");
  const [description, setDescription] = useState("امتحان المرحلة الثالثة");
  const [examUrl, setExamUrl] = useState("");
  const [duration, setDuration] = useState("40");
  const [marks, setMarks] = useState("10");
  const [publishNow, setPublishNow] = useState(false);

  useEffect(() => {
    api<{ok:boolean}>("/health").then(v => setHealth(v.ok ? "online" : "offline")).catch(() => setHealth("offline"));
  }, []);

  useEffect(() => {
    if (session?.role !== "teacher") return;
    refreshDashboard();
  }, [session?.accessToken, session?.role]);

  async function refreshDashboard() {
    if (!session?.accessToken) return;
    try { setDashboard(await api<Dashboard>("/teacher/dashboard", session.accessToken)); }
    catch (e) { setError(e instanceof Error ? e.message : "تعذر تحميل لوحة الأستاذ."); }
  }

  async function signIn(event: FormEvent) {
    event.preventDefault(); setError(""); setNotice(""); setBusy(true);
    try {
      const result = await api<Session>("/auth/login", undefined, { username: username.trim(), password, role: tab });
      setSession(result); setPassword(""); setDashboard(null);
      if (tab === "student") setNotice("تم تسجيل الدخول بنجاح. تحقق من الامتحان المتاح أدناه.");
    } catch (e) { setError(e instanceof Error ? e.message : "فشل تسجيل الدخول."); }
    finally { setBusy(false); }
  }

  async function signOut() {
    if (session) { try { await api("/auth/logout", session.accessToken, {}); } catch { /* session expires server-side */ } }
    setSession(null); setDashboard(null); setError(""); setNotice(""); setPassword("");
  }

  async function createExam(event: FormEvent) {
    event.preventDefault(); if (!session) return;
    setError(""); setNotice(""); setBusy(true);
    try {
      await api<Exam>("/teacher/exams", session.accessToken, {
        title, description, examUrl: examUrl.trim(), durationMinutes: Number(duration), totalMarks: Number(marks),
        status: publishNow ? "published" : "draft"
      });
      setNotice(publishNow ? "تم إنشاء الامتحان ونشره للطلبة." : "تم حفظ الامتحان كمسودة.");
      await refreshDashboard();
    } catch (e) { setError(e instanceof Error ? e.message : "تعذر إنشاء الامتحان."); }
    finally { setBusy(false); }
  }

  async function changeStatus(exam: Exam, status: Exam["status"]) {
    if (!session) return;
    setError(""); setNotice("");
    try {
      await api("/teacher/exams/status", session.accessToken, { examId: exam.id, status });
      setNotice("تم تحديث حالة الامتحان."); await refreshDashboard();
    } catch (e) { setError(e instanceof Error ? e.message : "تعذر تحديث الحالة."); }
  }

  const activeExam = session?.activeExam ?? null;
  const safeExamUrl = useMemo(() => {
    try { const u = new URL(activeExam?.examUrl || ""); return u.protocol === "https:" ? u.href : ""; } catch { return ""; }
  }, [activeExam?.examUrl]);

  return <div className="exam-shell" dir="rtl">
    <header className="topbar">
      <a className="brand" href="./" aria-label="الرئيسية"><span className="brand-mark">DC</span><span><b>الاتصالات الرقمية</b><small>المرحلة الثالثة · الامتحان الإلكتروني</small></span></a>
      <div className="topbar-right">
        <span className={`status ${health}`}>{health === "online" ? <Wifi size={15}/> : <WifiOff size={15}/>} {health === "online" ? "النظام متصل" : health === "checking" ? "جارٍ الاتصال" : "تعذر الاتصال"}</span>
        {session && <button className="quiet-btn" onClick={signOut}><LogOut size={16}/> خروج</button>}
      </div>
    </header>

    <main className="main-wrap">
      <section className="intro">
        <div className="eyebrow"><ShieldCheck size={16}/> بوابة الامتحان الرسمية</div>
        <h1>الاتصالات الرقمية<br/><span>الامتحان الإلكتروني.</span></h1>
        <p>امتحان إلكتروني لطلبة المرحلة الثالثة في الشعب 3A، 3B، 3C، 3D، 3E.</p>
        <div className="stats">
          <div><strong>10</strong><span>أسئلة اختيار من متعدد</span></div>
          <div><strong>40</strong><span>دقيقة</span></div>
          <div><strong>10</strong><span>الدرجة الكلية</span></div>
        </div>
      </section>

      {!session ? <section className="login-card">
        <div className="tabs" role="tablist" aria-label="نوع الدخول">
          <button className={tab === "student" ? "tab active" : "tab"} onClick={() => {setTab("student");setError("");}} role="tab" aria-selected={tab === "student"}><UserRound size={18}/> بوابة الطالب</button>
          <button className={tab === "teacher" ? "tab active" : "tab"} onClick={() => {setTab("teacher");setError("");}} role="tab" aria-selected={tab === "teacher"}><GraduationCap size={18}/> دخول الأستاذ</button>
        </div>
        <div className="card-body">
          <div className="card-title">
            <div className="card-icon">{tab === "student" ? <UserRound size={23}/> : <GraduationCap size={23}/>}</div>
            <div><span>{tab === "student" ? "دخول الطالب" : "دخول الأستاذ"}</span><h2>{tab === "student" ? "تسجيل دخول الطالب" : "لوحة تحكم الأستاذ"}</h2></div>
          </div>
          <p className="lead">{tab === "student" ? "أدخل رمزك الشخصي المخصص لك لعرض اسمك وحالة الامتحان." : "سجّل الدخول بحساب الأستاذ لإدارة الامتحانات ومتابعة حسابات الطلبة."}</p>
          <form onSubmit={signIn}>
            <label htmlFor="username">{tab === "student" ? "رمز الطالب" : "اسم مستخدم الأستاذ"}</label>
            <input id="username" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder={tab === "student" ? "مثال: sah120" : "اسم المستخدم"} required />
            <label htmlFor="password">كلمة المرور</label>
            <input id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="أدخل كلمة المرور" required />
            {error && <div className="alert"><AlertCircle size={17}/>{error}</div>}
            {notice && <div className="notice"><CheckCircle2 size={17}/>{notice}</div>}
            <button className="primary-btn" disabled={busy || health !== "online"}>{busy ? "جارٍ التحقق..." : "تسجيل الدخول"}</button>
          </form>
          <div className="privacy-note"><LockKeyhole size={15}/> رمز الدخول شخصي وسري. لا تشاركه مع أي شخص ولا تستخدم حساب طالب آخر.</div>
        </div>
      </section> : session.role === "student" ? <section className="dashboard-card">
        <div className="welcome"><div className="avatar"><UserRound/></div><div><span>مرحباً بك</span><h2>{session.displayName}</h2></div><span className="role-tag">طالب</span></div>
        <div className="divider"/>
        {activeExam ? <>
          <div className="exam-summary"><div className="summary-icon"><ClipboardList/></div><div><span>الامتحان المتاح</span><h3>{activeExam.title}</h3><p>{activeExam.description || "امتحان المرحلة الثالثة"}</p></div></div>
          <div className="stats compact"><div><strong>{activeExam.durationMinutes}</strong><span>دقيقة</span></div><div><strong>{activeExam.totalMarks}</strong><span>الدرجة الكلية</span></div></div>
          {safeExamUrl ? <a className="primary-btn launch-btn" href={safeExamUrl} target="_blank" rel="noopener noreferrer">بدء الامتحان <ExternalLink size={17}/></a> : <div className="setup-note">الامتحان منشور، لكن لم يضف الأستاذ رابط منصة الامتحان بعد.</div>}
        </> : <div className="empty-state"><BookOpen size={32}/><h3>لا يوجد امتحان منشور حالياً</h3><p>ستظهر تفاصيل الامتحان هنا عند نشره من الأستاذ.</p></div>}
      </section> : <section className="teacher-layout">
        <div className="teacher-heading"><div><span>لوحة الإدارة</span><h2>مرحباً {session.displayName}</h2></div><button className="refresh-btn" onClick={refreshDashboard}><RefreshCw size={16}/> تحديث البيانات</button></div>
        <div className="teacher-metrics">
          <div><Users/><strong>{dashboard?.students.length ?? "—"}</strong><span>حسابات الطلبة</span></div>
          <div><ClipboardList/><strong>{dashboard?.exams.length ?? "—"}</strong><span>الامتحانات</span></div>
          <div><Award/><strong>{dashboard?.exams.filter(x=>x.status==="published").length ?? "—"}</strong><span>امتحانات منشورة</span></div>
        </div>
        <div className="teacher-grid">
          <form className="create-card" onSubmit={createExam}>
            <div className="section-heading"><PlusCircle size={20}/><h3>إنشاء امتحان جديد</h3></div>
            <label htmlFor="exam-title">عنوان الامتحان</label><input id="exam-title" value={title} onChange={e=>setTitle(e.target.value)} required maxLength={160}/>
            <label htmlFor="exam-desc">الوصف</label><textarea id="exam-desc" value={description} onChange={e=>setDescription(e.target.value)} rows={2}/>
            <label htmlFor="exam-url">رابط منصة الامتحان (HTTPS)</label><input id="exam-url" type="url" value={examUrl} onChange={e=>setExamUrl(e.target.value)} placeholder="https://..." />
            <div className="two-fields"><div><label htmlFor="duration">المدة بالدقائق</label><input id="duration" type="number" min="1" max="300" value={duration} onChange={e=>setDuration(e.target.value)}/></div><div><label htmlFor="marks">الدرجة الكلية</label><input id="marks" type="number" min="1" value={marks} onChange={e=>setMarks(e.target.value)}/></div></div>
            <label className="publish-check"><input type="checkbox" checked={publishNow} onChange={e=>setPublishNow(e.target.checked)}/> نشر الامتحان فور إنشائه</label>
            <button className="primary-btn" disabled={busy}>{busy ? "جارٍ الحفظ..." : "حفظ الامتحان"}</button>
          </form>
          <div className="data-card">
            <div className="section-heading"><ClipboardList size={20}/><h3>قائمة الامتحانات</h3></div>
            {!dashboard?.exams.length ? <div className="empty-small">لم تتم إضافة امتحانات بعد.</div> : dashboard.exams.map(exam=><div className="exam-row" key={exam.id}><div><strong>{exam.title}</strong><span>{exam.durationMinutes} دقيقة · {exam.totalMarks} درجة</span></div><div className="row-actions"><span className={`state ${exam.status}`}>{exam.status==="published"?"منشور":exam.status==="closed"?"مغلق":"مسودة"}</span>{exam.status!=="published" ? <button onClick={()=>changeStatus(exam,"published")}>نشر</button> : <button onClick={()=>changeStatus(exam,"closed")}>إغلاق</button>}</div></div>)}
          </div>
        </div>
        <div className="data-card students-card"><div className="section-heading"><Users size={20}/><h3>حسابات الطلبة</h3></div><div className="students-list">{(dashboard?.students ?? []).map(student=><div className="student-row" key={student.username}><span className="student-avatar">{student.displayName.slice(-1)}</span><strong>{student.displayName}</strong><code>{student.username}</code><span className="last-login">{student.lastLoginAt ? new Date(student.lastLoginAt).toLocaleString("ar-IQ") : "لم يسجل الدخول بعد"}</span></div>)}</div></div>
      </section>}

      <section className="trust-row"><div><ShieldCheck size={18}/><span>مصادقة وصلاحيات من الخادم</span></div><div><Wifi size={18}/><span>اتصال مشفر HTTPS</span></div><div><BookOpen size={18}/><span>واجهة عربية متجاوبة</span></div><div><Clock3 size={18}/><span>جلسة محددة المدة</span></div></section>
      <footer>© 2026 · الاتصالات الرقمية · بوابة الامتحان الإلكتروني</footer>
    </main>
  </div>;
}
