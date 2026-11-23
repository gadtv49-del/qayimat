'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check, LogOut, Save, ShieldCheck } from 'lucide-react'
import { updateSubmission } from '@/app/actions/submissions'
import { authClient } from '@/lib/auth-client'
import type { AdminSubmission, SubmissionStatus } from '@/lib/submission-types'

const statusLabels: Record<SubmissionStatus, string> = {
  under_review: 'قيد المراجعة',
  viewed: 'تم الاطلاع',
  in_progress: 'قيد التنفيذ',
  replied: 'تم الرد',
}

export function CandidateDashboard({ initialItems }: { initialItems: AdminSubmission[] }) {
  const router = useRouter()
  const [items, setItems] = useState(initialItems)
  const [filter, setFilter] = useState<SubmissionStatus | 'all'>('all')
  const [savingId, setSavingId] = useState<number | null>(null)
  const [message, setMessage] = useState('')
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
        ? { ...row, response: draftResponses[item.id]?.trim() || null, respondedAt: draftResponses[item.id]?.trim() ? new Date().toISOString() : null }
        : row))
      router.refresh()
    }
    setSavingId(null)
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
        <p>راجع بيانات التواصل، حدّث حالة كل مشاركة، واكتب رداً يظهر في القائمة العامة بعد حفظه.</p>
      </section>
      <section className="candidate-summary" aria-label="إحصاءات المشاركات">
        <button className={filter === 'all' ? 'is-selected' : ''} onClick={() => setFilter('all')}><strong>{items.length.toLocaleString('ar-EG')}</strong><span>كل المشاركات</span></button>
        {(['under_review', 'viewed', 'in_progress', 'replied'] as const).map((status) => <button key={status} className={filter === status ? 'is-selected' : ''} onClick={() => setFilter(status)}><strong>{countByStatus(status).toLocaleString('ar-EG')}</strong><span>{statusLabels[status]}</span></button>)}
      </section>
      {message && <p className="candidate-save-notice" role="status">{message}</p>}
      {visibleItems.length === 0 ? <div className="candidate-empty"><strong>لا توجد مشاركات في هذا التصنيف</strong><span>ستظهر المشاركات الجديدة هنا عند إرسالها من الموقع.</span></div> : <section className="candidate-submission-list" aria-label="قائمة المشاركات">
        {visibleItems.map((item) => <article className="candidate-submission-card" key={item.id}>
          <div className="candidate-card-heading">
            <div><span className="candidate-kind">{item.kind === 'suggestion' ? 'مقترح تطوير' : 'طلب عضو'}</span><h2>{item.department}</h2></div>
            <time>{new Date(item.createdAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })}</time>
          </div>
          <p className="candidate-details">{item.details}</p>
          <div className="candidate-contact-details"><div><span>اسم العضو</span><strong>{item.name}</strong></div><div><span>بيانات التواصل</span><a href={item.contact.includes('@') ? `mailto:${item.contact}` : `tel:${item.contact}`}>{item.contact}</a></div></div>
          <div className="candidate-edit-row">
            <label>الحالة<select value={item.status} onChange={(event) => setItems((current) => current.map((row) => row.id === item.id ? { ...row, status: event.target.value as SubmissionStatus } : row))}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <label className="candidate-response-field">رد القائمة<textarea value={draftResponses[item.id] ?? ''} onChange={(event) => setDraftResponses((current) => ({ ...current, [item.id]: event.target.value }))} rows={3} maxLength={2000} placeholder="اكتب رداً واضحاً على المشاركة..." /></label>
          </div>
          {item.response && <div className="candidate-existing-response"><Check size={15} /><span>الرد المنشور حالياً: {item.response}</span></div>}
          <div className="candidate-card-actions"><span>{(draftResponses[item.id] ?? '').length.toLocaleString('ar-EG')} / ٢٠٠٠</span><button type="button" onClick={() => save(item)} disabled={savingId === item.id}><Save size={16} />{savingId === item.id ? 'جارٍ الحفظ...' : 'حفظ الحالة والرد'}</button></div>
        </article>)}
      </section>}
    </main>
  )
}
