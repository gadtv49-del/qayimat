'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, MessageCircle, Send } from 'lucide-react'
import { createSubmission } from './actions/submissions'
import type { CandidateSummary, PublicSubmission, SubmissionKind } from '@/lib/submission-types'

const statusLabels = {
  under_review: 'قيد المراجعة',
  viewed: 'تم الاطلاع',
  in_progress: 'قيد التنفيذ',
  replied: 'تم الرد',
} as const

const channels = [
  { label: 'واتساب ١', phone: '201005111050' },
  { label: 'واتساب ٢', phone: '201029955635' },
  { label: 'واتساب ٣', phone: '201175060640' },
]

type MemberFeedbackProps = {
  committees: string[]
  initialSubmissions: PublicSubmission[]
  candidates: CandidateSummary[]
}

export function MemberFeedback({ committees, initialSubmissions, candidates }: MemberFeedbackProps) {
  const router = useRouter()
  const submissions = initialSubmissions
  const [kind, setKind] = useState<SubmissionKind>('suggestion')
  const [department, setDepartment] = useState('')
  const [candidateUserId, setCandidateUserId] = useState('')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [details, setDetails] = useState('')
  const [website, setWebsite] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const selectedCandidate = candidates.find((candidate) => candidate.userId === candidateUserId)
  const whatsappTargets = selectedCandidate
    ? [{ label: selectedCandidate.fullName, phone: selectedCandidate.whatsapp }]
    : channels.slice(0, 2)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setNotice('')

    try {
      const result = await createSubmission({
        kind,
        department,
        name,
        contact,
        details,
        website,
        candidateUserId: candidateUserId || null,
      })
      setNotice(result.message)
      if (result.success && !website) {
        router.refresh()
        setKind('suggestion')
        setDepartment('')
        setCandidateUserId('')
        setName('')
        setContact('')
        setDetails('')
      }
    } catch {
      setNotice('تعذر إرسال المشاركة الآن. حاول مرة أخرى بعد قليل.')
    } finally {
      setSubmitting(false)
    }
  }

  function sendWhatsApp(phone: string) {
    if (!name.trim() || !department || !details.trim()) {
      setNotice('اكتب اسمك واختر اللجنة وأضف تفاصيل رسالتك أولاً.')
      return
    }
    const typeLabel = kind === 'suggestion' ? 'مقترح تطوير' : 'طلب عضو'
    const targetLine = selectedCandidate ? `\nمتابعة: ${selectedCandidate.fullName}` : ''
    const text = `${typeLabel}${targetLine}\nالاسم: ${name.trim()}\nبيانات التواصل: ${contact.trim() || 'أفضل التواصل عبر واتساب'}\nالمحور: ${department}\n\n${details.trim()}`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="section suggestions-section">
        <style>{`
          .theme-dark #suggestions p,
          .dark #suggestions p,
          [data-theme="dark"] #suggestions p {
            color: #e2e8f0;
            opacity: 1;
          }
          #contact,
          .theme-dark #contact,
          .dark #contact,
          [data-theme="dark"] #contact {
            color: #ffffff !important;
          }
          #contact .kicker,
          .theme-dark #contact .kicker,
          .dark #contact .kicker,
          [data-theme="dark"] #contact .kicker {
            color: #ffffff !important;
            opacity: 1 !important;
            font-size: 1.12rem !important;
            font-weight: 800 !important;
          }
          #contact p,
          .theme-dark #contact p,
          .dark #contact p,
          [data-theme="dark"] #contact p {
            color: #ffffff !important;
            opacity: 1 !important;
            font-size: 1.02rem;
            line-height: 1.65;
          }
          #contact .contact-channels a,
          #contact .contact-channels a span,
          .theme-dark #contact .contact-channels a,
          .theme-dark #contact .contact-channels a span,
          .dark #contact .contact-channels a,
          .dark #contact .contact-channels a span,
          [data-theme="dark"] #contact .contact-channels a,
          [data-theme="dark"] #contact .contact-channels a span {
            color: #ffffff !important;
            opacity: 1 !important;
          }
        `}</style>

        <div className="section-heading" id="suggestions" style={{ scrollMarginTop: '24px' }}>
          <div><span className="kicker">مساحة مفتوحة للأفكار</span><h2>مقترحاتكم هي<br /><em>بداية التطوير.</em></h2></div>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>مرحباً بأعضاء النادي. شاركونا مقترح تطوير أو طلب عضو، وستتابع القائمة حالته وترد عليه. بيانات تواصلك لا تظهر في القائمة العامة.</p>
        </div>

        <div className="suggestion-layout" id="suggestion-form-anchor">
          <form className="suggestion-form" onSubmit={submit}>
            <fieldset className="submission-kind">
              <legend>نوع المشاركة</legend>
              <label><input type="radio" name="kind" value="suggestion" checked={kind === 'suggestion'} onChange={() => setKind('suggestion')} /> مقترح تطوير</label>
              <label><input type="radio" name="kind" value="member_request" checked={kind === 'member_request'} onChange={() => setKind('member_request')} /> طلب عضو</label>
            </fieldset>
            <label htmlFor="committee-select">المحور أو اللجنة / القسم المرتبط</label>
            <select id="committee-select" value={department} onChange={(event) => setDepartment(event.target.value)} required>
              <option value="" disabled>اختر من اللجان الـ ١٩</option>
              {committees.map((committee) => <option key={committee} value={committee}>{committee}</option>)}
            </select>
            {candidates.length > 0 && (
              <>
                <label htmlFor="candidate-select">توجيه المتابعة إلى عضو محدد <span>(اختياري)</span></label>
                <select
                  id="candidate-select"
                  value={candidateUserId}
                  onChange={(event) => setCandidateUserId(event.target.value)}
                >
                  <option value="">عام للقائمة</option>
                  {candidates.map((candidate) => (
                    <option key={candidate.userId} value={candidate.userId}>
                      {candidate.fullName} · {candidate.title}
                    </option>
                  ))}
                </select>
              </>
            )}
            <label htmlFor="member-name">الاسم</label>
            <input id="member-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={100} required placeholder="الاسم الذي نستخدمه للتواصل معك" />
            <label htmlFor="member-contact">بيانات التواصل</label>
            <input id="member-contact" value={contact} onChange={(event) => setContact(event.target.value)} autoComplete="tel" maxLength={120} required placeholder="رقم هاتف أو بريد إلكتروني" />
            <label htmlFor="member-details">تفاصيل المقترح أو الطلب</label>
            <textarea id="member-details" value={details} onChange={(event) => setDetails(event.target.value)} placeholder="اكتب الفكرة أو الطلب وما الذي تتمنى تحسينه..." rows={5} required minLength={8} maxLength={2000} />
            <label className="honeypot" htmlFor="member-website" aria-hidden="true">اترك هذا الحقل فارغاً<input id="member-website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" /></label>
            <div className="form-meta"><span>تظهر التفاصيل والرد فقط؛ الاسم ووسيلة التواصل للمرشح</span><span>{details.length.toLocaleString('ar-EG')} / ٢٠٠٠</span></div>
            <button className="button button-dark submit-button" type="submit" disabled={submitting}><Send size={16} /> {submitting ? 'جارٍ الإرسال...' : 'إرسال للمراجعة'} <ArrowLeft size={16} /></button>
            <div className="whatsapp-actions">
              {whatsappTargets.map((channel) => <button key={channel.phone} type="button" onClick={() => sendWhatsApp(channel.phone)}><MessageCircle size={16} /> إرسال عبر واتساب · {channel.label}</button>)}
            </div>
            <p className="privacy-note">يرجى عدم كتابة بيانات حساسة في نص المقترح؛ الاسم ورقم التواصل لا يظهران للزوار.</p>
            {notice && <p role="status" className="form-notice">{notice}</p>}
          </form>
          <aside className="review-panel" id="requests" aria-live="polite">
            <div className="review-head"><div><span className="kicker">طلبات الأعضاء</span><h3>متابعة المقترحات والردود</h3></div><span className="review-count">{submissions.length.toLocaleString('ar-EG')}</span></div>
            <p className="review-intro">تظهر هنا المشاركات التي تم الاطلاع عليها أو يجري العمل عليها، مع رد القائمة عند توفره.</p>
            {submissions.length === 0 ? <div className="review-empty"><div className="empty-icon"><MessageCircle size={20} /></div><p>كل مشاركة تصلنا محل اهتمام</p><span>ستظهر حالة المشاركة هنا بعد مراجعتها.</span></div> : <div className="review-list">{submissions.map((item) => <article className="review-item" key={item.id}>
              <div className="review-item-top"><span>{item.kind === 'suggestion' ? 'مقترح تطوير' : 'طلب عضو'} · {item.department}</span><time>{new Date(item.createdAt).toLocaleDateString('ar-EG')}</time></div>
              {item.candidateName && <span className="review-assignee">متابعة: {item.candidateName} · {item.candidateTitle}</span>}
              <p>{item.details}</p>
              <span className={`status-badge status-${item.status}`}>{statusLabels[item.status]}</span>
              {item.response && <div className="candidate-response"><strong>رد {item.responderName ?? 'القائمة'}{item.responderTitle ? ` · ${item.responderTitle}` : ''}</strong><p>{item.response}</p>{item.respondedAt && <time>{new Date(item.respondedAt).toLocaleDateString('ar-EG')}</time>}</div>}
            </article>)}</div>}
          </aside>
        </div>
        <p className="storage-note">تُحفظ المشاركات في قاعدة بيانات آمنة للمراجعة. لا تُعرض الأسماء أو بيانات التواصل في هذه القائمة.</p>
      </section>

      <section className="contact-banner" id="contact">
        <div>
          <span
            className="kicker"
            style={{
              color: '#ffffff',
              fontSize: '1.12rem',
              fontWeight: 800,
              opacity: 1,
            }}
          >
            تواصل معنا
          </span>
          <h2 style={{ color: '#ffffff', lineHeight: 1.35 }}>
            أهلاً بأعضاء النادي،<br />
            <em style={{ color: '#f3d078', fontStyle: 'normal' }}>صوتكم مهم ومشاركتكم تصنع الفرق.</em>
          </h2>
          <p
            style={{
              color: '#ffffff',
              opacity: 1,
              fontSize: '1.02rem',
              lineHeight: 1.65,
            }}
          >
            يسعد قائمة التغيير والتطوير الاستماع إلى آرائكم ومقترحاتكم مباشرة.
          </p>
        </div>
        <div className="contact-channels" aria-label="قنوات التواصل المباشر">
          {channels.map((channel) => (
            <a
              key={channel.phone}
              href={`https://wa.me/${channel.phone}`}
              target="_blank"
              rel="noreferrer"
              style={{
                color: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                fontWeight: 700,
                fontSize: '1.02rem',
                padding: '12px 16px',
                borderRadius: 12,
                opacity: 1,
              }}
            >
              <MessageCircle size={19} style={{ color: '#4ade80', flexShrink: 0 }} />
              <span style={{ color: '#ffffff', fontWeight: 700, opacity: 1 }}>{channel.label}</span>
              <span dir="ltr" style={{ color: '#ffffff', fontWeight: 700, opacity: 1, fontSize: '1.02rem' }}>
                +{channel.phone}
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
