'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check, KeyRound, LogOut, Save, ShieldCheck } from 'lucide-react'
import { addCandidate, updateCandidate, updateSubmission } from '@/app/actions/submissions'
import { authClient } from '@/lib/auth-client'
import type { AdminSubmission, CandidateSummary, SubmissionStatus } from '@/lib/submission-types'

const statusLabels: Record<SubmissionStatus, string> = {
  under_review: 'قيد المراجعة',
  viewed: 'تم الاطلاع',
  in_progress: 'قيد التنفيذ',
  replied: 'تم الرد',
}

function CandidateEditor({ candidate }: { candidate: CandidateSummary }) {
  const [draft, setDraft] = useState({ fullName: candidate.fullName, title: candidate.title, whatsapp: candidate.whatsapp })
  const [pending, setPending] = useState(false)
  const [notice, setNotice] = useState('')

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    const result = await updateCandidate({ userId: candidate.userId, ...draft })
    setNotice(result.message)
    setPending(false)
  }

  return <article className="candidate-editor">
    <div className="candidate-avatar">{candidate.imageUrl ? <img src={candidate.imageUrl} alt="" /> : candidate.fullName.slice(0, 1)}</div>
    <form className="candidate-edit-form" onSubmit={save}>
      <label className="sr-only">الاسم الكامل<input required minLength={2} maxLength={100} value={draft.fullName} onChange={(event) => setDraft((value) => ({ ...value, fullName: event.target.value }))} /></label>
      <label className="sr-only">الصفة داخل القائمة<input required minLength={2} maxLength={120} value={draft.title} onChange={(event) => setDraft((value) => ({ ...value, title: event.target.value }))} /></label>
      <label className="sr-only">واتساب دولي<input required type="tel" dir="ltr" value={draft.whatsapp} onChange={(event) => setDraft((value) => ({ ...value, whatsapp: event.target.value }))} /></label>
      {notice && <span role="status" className="candidate-inline-notice">{notice}</span>}
      <div className="candidate-edit-actions"><span>{candidate.userId.startsWith('pending:') ? 'بانتظار تفعيل الحساب' : 'حساب مفعّل'}</span><button type="submit" disabled={pending}>{pending ? 'جارٍ الحفظ...' : 'حفظ بيانات العضو'}</button></div>
    </form>
  </article>
}

export function CandidateDashboard({ initialItems, profile, candidates }: { initialItems: AdminSubmission[]; profile: { fullName: string; title: string; role: string }; candidates: CandidateSummary[] }) {
  const router = useRouter()
  const [items, setItems] = useState(initialItems)
  const [filter, setFilter] = useState<SubmissionStatus | 'all'>('all')
  const [savingId, setSavingId] = useState<number | null>(null)
  const [message, setMessage] = useState('')
  const [candidateForm, setCandidateForm] = useState({ fullName: '', title: '', email: '', whatsapp: '' })
  const [addingCandidate, setAddingCandidate] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [passwordNotice, setPasswordNotice] = useState('')
  const [changingPassword, setChangingPassword] = useState(false)
  const [draftResponses, setDraftResponses] = useState<Record<number, string>>(
    Object.fromEntries(initialItems.map((item) => [item.id, item.response ?? ''])),
  )
  const visibleItems = filter === 'all' ? items : items.filter((item) => item.status === filter)
  const countByStatus = (status: SubmissionStatus) => items.filter((item) => item.status === status).length

  async function save(item: AdminSubmission) {
    setSavingId(item.id)
    setMessage('')
    const result = await updateSubmission({
      id: item.id,
      status: item.status,
      response: draftResponses[item.id] ?? '',
    })
    setMessage(result.message)
    if (result.success) {
      setItems((current) => current.map((row) => row.id === item.id
        ? {
            ...row,
            response: draftResponses[item.id]?.trim() || row.response,
            status: draftResponses[item.id]?.trim() ? 'replied' : row.status,
            responderName: profile.fullName,
            responderTitle: profile.title,
            respondedAt: draftResponses[item.id]?.trim() ? new Date().toISOString() : row.respondedAt,
          }
        : row))
      router.refresh()
    }
    setSavingId(null)
  }

  async function createCandidate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAddingCandidate(true)
    setMessage('')
    const result = await addCandidate(candidateForm)
    setMessage(result.message)
    if (result.success) setCandidateForm({ fullName: '', title: '', email: '', whatsapp: '' })
    setAddingCandidate(false)
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordNotice('')
    if (newPassword !== passwordConfirmation) {
      setPasswordNotice('تأكيد كلمة المرور الجديدة غير مطابق.')
      return
    }
    setChangingPassword(true)
    const result = await authClient.changePassword({ currentPassword, newPassword, revokeOtherSessions: true })
    setPasswordNotice(result.error ? 'تعذر تغيير كلمة المرور. تحقق من كلمة المرور الحالية وحاول مجدداً.' : 'تم تغيير كلمة المرور بنجاح.')
    if (!result.error) {
      setCurrentPassword('')
      setNewPassword('')
      setPasswordConfirmation('')
    }
    setChangingPassword(false)
  }

  async function signOut() {
    await authClient.signOut()
    router.replace('/candidate/sign-in')
    router.refresh()
  }

  return (
    <main className="candidate-dashboard" dir="rtl" lang="ar">
      <header className="candidate-dashboard-header">
        <a href="/" className="candidate-back-link"><ArrowRight size={16} /> الموقع الرئيسي</a>
        <div className="candidate-dashboard-brand"><ShieldCheck size={19} /><span>لوحة القائمة للمراجعة والرد</span></div>
        <button className="candidate-logout" type="button" onClick={signOut}><LogOut size={16} /> تسجيل الخروج</button>
      </header>
      <section className="candidate-dashboard-intro">
        <span className="candidate-eyebrow">لوحة إدارة المشاركات</span>
        <h1>طلبات الأعضاء ومقترحاتهم</h1>
        <p>مرحباً {profile.fullName} · {profile.title}. راجع الطلبات الموجهة إليك، وأجب عنها باسمك وصفَتك.</p>
      </section>
      <form className="candidate-password-form" onSubmit={changePassword}>
        <div><KeyRound size={18} /><div><strong>تغيير كلمة المرور</strong><span>اختر كلمة مرور جديدة لا تقل عن ١٢ حرفاً.</span></div></div>
        <label>كلمة المرور الحالية<input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} autoComplete="current-password" required /></label>
        <label>كلمة المرور الجديدة<input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" minLength={12} required /></label>
        <label>تأكيد كلمة المرور<input type="password" value={passwordConfirmation} onChange={(event) => setPasswordConfirmation(event.target.value)} autoComplete="new-password" minLength={12} required /></label>
        <button className="candidate-primary-button" type="submit" disabled={changingPassword}>{changingPassword ? 'جارٍ التغيير...' : 'حفظ كلمة المرور'}</button>
        {passwordNotice && <p className="candidate-password-notice" role="status">{passwordNotice}</p>}
      </form>
      <section className="candidate-summary" aria-label="إحصاءات المشاركات">
        <button className={filter === 'all' ? 'is-selected' : ''} onClick={() => setFilter('all')}><strong>{items.length.toLocaleString('ar-EG')}</strong><span>كل المشاركات</span></button>
        {(['under_review', 'viewed', 'in_progress', 'replied'] as const).map((status) => <button key={status} className={filter === status ? 'is-selected' : ''} onClick={() => setFilter(status)}><strong>{countByStatus(status).toLocaleString('ar-EG')}</strong><span>{statusLabels[status]}</span></button>)}
      </section>
      {profile.role === 'admin' && <section className="candidate-management" aria-labelledby="candidate-management-title">
        <div className="candidate-management-heading"><div><span className="candidate-eyebrow">إدارة القائمة</span><h2 id="candidate-management-title">الأعضاء والمرشحون</h2></div><span>{candidates.length.toLocaleString('ar-EG')} أعضاء</span></div>
        <div className="candidate-roster">{candidates.map((candidate) => <CandidateEditor key={candidate.userId} candidate={candidate} />)}</div>
        <form className="candidate-add-form" onSubmit={createCandidate}>
          <label>الاسم الكامل<input required minLength={2} maxLength={100} value={candidateForm.fullName} onChange={(event) => setCandidateForm((form) => ({ ...form, fullName: event.target.value }))} /></label>
          <label>الصفة داخل القائمة<input required minLength={2} maxLength={120} value={candidateForm.title} onChange={(event) => setCandidateForm((form) => ({ ...form, title: event.target.value }))} /></label>
          <label>البريد الإلكتروني<input required type="email" autoComplete="email" value={candidateForm.email} onChange={(event) => setCandidateForm((form) => ({ ...form, email: event.target.value }))} /></label>
          <label>واتساب دولي<input required type="tel" dir="ltr" placeholder="2010…" value={candidateForm.whatsapp} onChange={(event) => setCandidateForm((form) => ({ ...form, whatsapp: event.target.value }))} /></label>
          <button className="candidate-primary-button" disabled={addingCandidate}>{addingCandidate ? 'جارٍ الإضافة...' : 'إضافة عضو للقائمة'}</button>
        </form>
        <p className="candidate-management-note">بعد الإضافة، يسجّل العضو بريده المحدد وينشئ كلمة مروره بنفسه. لا تُرسل كلمات المرور ولا تُخزّنها لوحة الإدارة.</p>
      </section>}
      {message && <p className="candidate-save-notice" role="status">{message}</p>}
      {visibleItems.length === 0 ? <div className="candidate-empty"><strong>لا توجد مشاركات في هذا التصنيف</strong><span>ستظهر المشاركات الجديدة هنا عند إرسالها من الموقع.</span></div> : <section className="candidate-submission-list" aria-label="قائمة المشاركات">
        {visibleItems.map((item) => <article className="candidate-submission-card" key={item.id}>
          <div className="candidate-card-heading">
            <div><span className="candidate-kind">{item.kind === 'suggestion' ? 'مقترح تطوير' : 'طلب عضو'}</span><h2>{item.department}</h2></div>
            <time>{new Date(item.createdAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })}</time>
          </div>
          <p className="candidate-details">{item.details}</p>
          {item.candidateUserId && <p className="candidate-assignment">موجّه إلى: {candidates.find((candidate) => candidate.userId === item.candidateUserId)?.fullName ?? 'عضو القائمة'}</p>}
          <div className="candidate-contact-details"><div><span>اسم العضو</span><strong>{item.name}</strong></div><div><span>بيانات التواصل</span><a href={item.contact.includes('@') ? `mailto:${item.contact}` : `tel:${item.contact}`}>{item.contact}</a></div></div>
          <div className="candidate-edit-row">
            <label>الحالة<select value={item.status} onChange={(event) => setItems((current) => current.map((row) => row.id === item.id ? { ...row, status: event.target.value as SubmissionStatus } : row))}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <label className="candidate-response-field">رد القائمة<textarea value={draftResponses[item.id] ?? ''} onChange={(event) => setDraftResponses((current) => ({ ...current, [item.id]: event.target.value }))} rows={3} maxLength={3000} placeholder="اكتب رداً واضحاً على المشاركة..." /></label>
          </div>
          {item.response && <div className="candidate-existing-response"><Check size={15} /><span>الرد المنشور حالياً: {item.response}</span></div>}
          <div className="candidate-card-actions"><span>{(draftResponses[item.id] ?? '').length.toLocaleString('ar-EG')} / ٣٠٠٠</span><button type="button" onClick={() => save(item)} disabled={savingId === item.id}><Save size={16} color="#ffffff" />{savingId === item.id ? 'جارٍ الحفظ...' : 'حفظ الحالة والرد'}</button></div>
        </article>)}
      </section>}
    </main>
  )
}
