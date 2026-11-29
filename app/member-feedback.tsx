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

const candidateRoster = [
  { fullName: 'محمد الهوبي', title: 'رئيس مجلس الإدارة' },
  { fullName: 'أحمد هيبة', title: 'نائب رئيس مجلس الإدارة' },
  { fullName: 'سيد دياب', title: 'أمين الصندوق' },
  { fullName: 'محمد طارق', title: 'عضو' },
  { fullName: 'حسام سمير', title: 'عضو' },
  { fullName: 'ياسين الفقي', title: 'عضو' },
  { fullName: 'احمد جاد', title: 'عضو' },
  { fullName: 'حسن بهي', title: 'عضو' },
  { fullName: 'محمد فاروق', title: 'عضو' },
]

type MemberFeedbackProps = {
  committees: string[]
  initialSubmissions: PublicSubmission[]
  candidates: CandidateSummary[]
}
const candidateImages: Record<string, string> = {
  'محمد الهوبي': '/mohamed-elhoby.jpg',
  'أحمد هيبة': '/ahmed-heba.jpg',
  'سيد دياب': '/sayed-diab.jpg',
  'محمد طارق': '/mohamed-tarek.jpg',
  'حسام سمير': '/hossam-samir.jpg',
  'ياسين الفقي': '/yassin-elfeky.jpg',
  'احمد جاد': '/ahmed-gad.jpg',
  'حسن بهي': '/hassan-bahy.jpg',
  'محمد فاروق': '/mohamed-farouk.jpg',
}
type CandidateContact = {
  phones?: string[];
  email?: string;
};

const toWhatsappNumber = (rawPhone: string): string => {
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("20")) return digits;
  if (digits.startsWith("0")) return `20${digits.slice(1)}`;
  return `20${digits}`;
};

const candidateContacts: Record<string, CandidateContact> = {
  "ياسين الفقي": {
    phones: ["01006044199"],
    email: "yasso.elfeky@gmail.com",
  },
  "احمد جاد": {
    phones: ["01005111050", "01029955635", "01157060640"],
    email: "gadtv49@gmail.com",
  },
  "محمد الهوبي": {
    phones: ["01013943473", "01222911783"],
  },
  "أحمد هيبة": {
    phones: ["01118881744"],
  },
  "سيد دياب": {
    phones: ["01002719978"],
  },
  "حسام سمير": {
    phones: ["01002453592"],
  },
  "محمد فاروق": {
    phones: ["01007818579"],
  },
  "حسن بهي": {
    phones: [],
  },
  "محمد طارق": {
    phones: ["01050755572", "01205745684"],
  },
};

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
  const rosterCandidates = candidateRoster.map((member) => ({
    ...member,
    account: candidates.find((candidate) => candidate.fullName === member.fullName),
  }))
  const whatsappTargets = selectedCandidate ? [{ label: selectedCandidate.fullName, phone: selectedCandidate.whatsapp }] : channels.slice(0, 2)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setNotice('')

    try {
      const result = await createSubmission({ kind, department, name, contact, details, website, candidateUserId: candidateUserId || null })
      setNotice(result.message)
      if (result.success && !website) {
        router.refresh()
        setKind('suggestion')
        setDepartment('')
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
    const text = `${typeLabel}\nالاسم: ${name.trim()}\nبيانات التواصل: ${contact.trim() || 'أفضل التواصل عبر واتساب'}\nالمحور: ${department}\n\n${details.trim()}`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="section suggestions-section" id="suggestions">
        <div className="candidate-contact-block" id="candidate-contact">
          <div className="candidate-contact-heading">
            <div><span className="kicker">أعضاء قائمة التغيير والتطوير</span><h2>تواصل مع مرشحك</h2></div>
            <p>اختر عضواً لتوجيه سؤالك أو مقترحك إليه مباشرة، أو أرسل رسالة عامة للقائمة. تُعرض الإجابات باسم صاحب الحساب وصفته.</p>
          </div>
          <ol className="candidate-contact-roster">
            {rosterCandidates.map((member, index) => (
              <li
                key={member.fullName}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    width: '100%',
                  }}
                >
                  <img
                    src={candidateImages[member.fullName] ?? '/ahmed-gad.jpg'}
                    alt={member.fullName}
                    style={{
                      width: 56,
                      height: 56,
                      minWidth: 56,
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                  <span className="candidate-contact-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div
                    className="candidate-contact-details-copy"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <strong
                      style={{
                        display: 'block',
                        fontSize: '1rem',
                        fontWeight: 700,
                        wordBreak: 'normal',
                        overflowWrap: 'normal',
                        whiteSpace: 'normal',
                        lineHeight: 1.4,
                      }}
                    >
                      {member.fullName}
                    </strong>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        opacity: 0.85,
                        wordBreak: 'normal',
                        overflowWrap: 'normal',
                        whiteSpace: 'normal',
                        lineHeight: 1.35,
                      }}
                    >
                      {member.title}
                    </span>
                  </div>
                </div>

                {candidateContacts[member.fullName] && (
                  <div className="mt-1 flex flex-col gap-2 w-full">
                    {(candidateContacts[member.fullName].phones ?? []).map((rawPhone, idx) => {
                      const cleanPhone = rawPhone.replace(/\s+/g, "");
                      const waNumber = toWhatsappNumber(cleanPhone);
                      const hasMultiplePhones =
                        (candidateContacts[member.fullName].phones?.length ?? 0) > 1;
                      const labelSuffix = hasMultiplePhones ? ` ${idx + 1}` : "";

                      return (
                        <div
                          key={`${cleanPhone}-${idx}`}
                          className="flex flex-wrap items-center gap-2"
                        >
                          <a
                            href={`tel:${cleanPhone}`}
                            style={{ color: '#ffffff' }}
                            className="inline-flex items-center justify-center rounded-lg bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
                          >
                            اتصال{labelSuffix} ({cleanPhone})
                          </a>
                          {waNumber && (
                            <a
                              href={`https://wa.me/${waNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: '#ffffff' }}
                              className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
                            >
                              واتساب{labelSuffix}
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
            ))}
          </ol>
          <button type="button" className={candidateUserId ? 'candidate-general-choice' : 'candidate-general-choice is-selected'} aria-pressed={!candidateUserId} onClick={() => setCandidateUserId('')}>عام للقائمة</button>
          {candidates.length === 0 && <p className="candidate-roster-note">يجري تفعيل حسابات المرشحين من لوحة منسق القائمة. بعد إضافة البريد والصفة وواتساب لكل عضو وتفعيل حسابه، سيظهر خيار توجيه الرسالة إليه هنا.</p>}
        </div>
        <div className="section-heading">
          <div><span className="kicker">مساحة مفتوحة للأفكار</span><h2>مقترحاتكم هي<br /><em>بداية التطوير.</em></h2></div>
          <p>مرحباً بأعضاء النادي. شاركونا مقترح تطوير أو طلب عضو، وستتابع القائمة حالته وترد عليه. بيانات تواصلك لا تظهر في القائمة العامة.</p>
        </div>
        <div className="suggestion-layout">
          <form className="suggestion-form" onSubmit={submit}>
            <fieldset className="submission-kind">
              <legend>نوع المشاركة</legend>
              <label><input type="radio" name="kind" value="suggestion" checked={kind === 'suggestion'} onChange={() => setKind('suggestion')} /> مقترح تطوير</label>
              <label><input type="radio" name="kind" value="member_request" checked={kind === 'member_request'} onChange={() => setKind('member_request')} /> طلب عضو</label>
            </fieldset>
            <label htmlFor="committee-select">المحور أو اللجنة / القسم المرتبط</label>
            <select id="committee-select" value={department} onChange={(event) => setDepartment(event.target.value)} required>
              <option value="" disabled>اختر من اللجان والأقسام الـ ٢٣</option>
              {committees.map((committee) => <option key={committee} value={committee}>{committee}</option>)}
            </select>
            <label htmlFor="candidate-select">توجيه السؤال إلى عضو محدد <span>(اختياري)</span></label>
            <select id="candidate-select" value={candidateUserId} onChange={(event) => setCandidateUserId(event.target.value)}>
              <option value="">عام للقائمة</option>
              {candidates.map((candidate) => <option key={candidate.userId} value={candidate.userId}>{candidate.fullName} · {candidate.title}</option>)}
            </select>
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
        <div><span className="kicker">تواصل معنا</span><h2>أهلاً بأعضاء النادي،<br /><em>صوتكم مهم ومشاركتكم تصنع الفرق.</em></h2><p>يسعد قائمة التغيير والتطوير الاستماع إلى آرائكم ومقترحاتكم مباشرة.</p></div>
        <div className="contact-channels" aria-label="قنوات التواصل المباشر">{channels.map((channel) => <a key={channel.phone} href={`https://wa.me/${channel.phone}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> {channel.label} <span dir="ltr">+{channel.phone}</span></a>)}</div>
      </section>
    </>
  )
}
