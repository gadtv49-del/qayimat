'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, MessageCircle, Pencil, Phone, Send, X } from 'lucide-react'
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

type CustomMemberProfile = {
  fullName: string;
  title: string;
  avatarUrl: string;
  email: string;
  phones: string[];
};

const MEMBER_OVERRIDES_KEY = 'qayimat_member_profiles_v1';

const toWhatsappNumber = (rawPhone: string): string => {
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("20")) return digits;
  if (digits.startsWith("0")) return `20${digits.slice(1)}`;
  return `20${digits}`;
};

const normalizeArabicName = (value?: string | null): string =>
  (value ?? '')
    .trim()
    .replace(/[أإآ]/g, 'ا')
    .replace(/\s+/g, ' ');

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
    phones: ["01091112368"],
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
  const [selectedRosterName, setSelectedRosterName] = useState('')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [details, setDetails] = useState('')
  const [website, setWebsite] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [memberOverrides, setMemberOverrides] = useState<Record<string, CustomMemberProfile>>({})
  const [editingOriginalName, setEditingOriginalName] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({
    fullName: '',
    title: '',
    avatarUrl: '',
    email: '',
    phone: '',
  })

  useEffect(() => {
    try {
      const saved = localStorage.getItem(MEMBER_OVERRIDES_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === 'object') {
          setMemberOverrides(parsed)
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [])

  function startEditingMember(originalName: string, currentProfile: CustomMemberProfile) {
    setEditingOriginalName(originalName)
    setEditForm({
      fullName: currentProfile.fullName,
      title: currentProfile.title,
      avatarUrl: currentProfile.avatarUrl,
      email: currentProfile.email,
      phone: currentProfile.phones.join(', '),
    })
  }

  function saveMemberEdit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editingOriginalName) return
    const phonesList = editForm.phone
      .split(/[,،\n]+/)
      .map((p) => p.trim())
      .filter(Boolean)

    const nextOverrides: Record<string, CustomMemberProfile> = {
      ...memberOverrides,
      [editingOriginalName]: {
        fullName: editForm.fullName.trim() || editingOriginalName,
        title: editForm.title.trim() || 'عضو',
        avatarUrl: editForm.avatarUrl.trim() || candidateImages[editingOriginalName] || '/ahmed-gad.jpg',
        email: editForm.email.trim(),
        phones: phonesList.length > 0 ? phonesList : candidateContacts[editingOriginalName]?.phones ?? [],
      },
    }
    setMemberOverrides(nextOverrides)
    try {
      localStorage.setItem(MEMBER_OVERRIDES_KEY, JSON.stringify(nextOverrides))
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
    setEditingOriginalName(null)
  }

  const selectedCandidate = candidates.find((candidate) => candidate.userId === candidateUserId)

  const rosterCandidates = candidateRoster.map((member) => {
    const override = memberOverrides[member.fullName]
    const displayName = override?.fullName || member.fullName
    const displayTitle = override?.title || member.title
    const displayAvatar = override?.avatarUrl || candidateImages[member.fullName] || '/ahmed-gad.jpg'
    const displayEmail = override?.email ?? candidateContacts[member.fullName]?.email ?? ''
    const displayPhones = override?.phones ?? candidateContacts[member.fullName]?.phones ?? []

    const normalizedMemberName = normalizeArabicName(displayName)
    const normalizedOriginalName = normalizeArabicName(member.fullName)
    const account = candidates.find(
      (candidate) =>
        normalizeArabicName(candidate.fullName) === normalizedMemberName ||
        normalizeArabicName(candidate.fullName) === normalizedOriginalName
    )
    const memberSubmissions = submissions.filter(
      (item) =>
        normalizeArabicName(item.candidateName) === normalizedMemberName ||
        normalizeArabicName(item.candidateName) === normalizedOriginalName
    )
    return {
      originalName: member.fullName,
      fullName: displayName,
      title: displayTitle,
      avatarUrl: displayAvatar,
      email: displayEmail,
      phones: displayPhones,
      account,
      memberSubmissions,
    }
  })

  const activeTargetLabel = selectedCandidate?.fullName || selectedRosterName
  const whatsappTargets = selectedCandidate
    ? [{ label: selectedCandidate.fullName, phone: selectedCandidate.whatsapp }]
    : channels.slice(0, 2)

  function handleSelectCandidate(memberFullName: string, accountUserId?: string) {
    setSelectedRosterName(memberFullName)
    setCandidateUserId(accountUserId ?? '')
    const formElement = document.getElementById('suggestion-form-anchor')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleSelectGeneral() {
    setSelectedRosterName('')
    setCandidateUserId('')
    const formElement = document.getElementById('suggestion-form-anchor')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setNotice('')

    const detailsWithTarget =
      !candidateUserId && selectedRosterName
        ? `[موجه إلى: ${selectedRosterName}]\n${details}`
        : details

    try {
      const result = await createSubmission({
        kind,
        department,
        name,
        contact,
        details: detailsWithTarget,
        website,
        candidateUserId: candidateUserId || null,
      })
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
    const targetLine = activeTargetLabel ? `\nموجه إلى: ${activeTargetLabel}` : ''
    const text = `${typeLabel}${targetLine}\nالاسم: ${name.trim()}\nبيانات التواصل: ${contact.trim() || 'أفضل التواصل عبر واتساب'}\nالمحور: ${department}\n\n${details.trim()}`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="section suggestions-section" id="suggestions">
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

        <div className="candidate-contact-block" id="candidate-contact">
          <div className="candidate-contact-heading">
            <div><span className="kicker">أعضاء قائمة التغيير والتطوير</span><h2>تواصل مع مرشحك</h2></div>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>اختر عضواً لتوجيه سؤالك أو مقترحك إليه مباشرة، أو أرسل رسالة عامة للقائمة. تُعرض الإجابات باسم صاحب الحساب وصفته.</p>
          </div>

          {editingOriginalName && (
            <form
              onSubmit={saveMemberEdit}
              style={{
                padding: 14,
                borderRadius: 12,
                border: '1px solid rgba(148, 163, 184, 0.4)',
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                color: '#ffffff',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 10,
                marginBottom: 14,
              }}
            >
              <div style={{ gridColumn: '1 / -1', fontWeight: 800, fontSize: '0.95rem', color: '#f3d078' }}>
                تعديل بيانات العضو: {editingOriginalName}
              </div>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem' }}>
                <span>الاسم</span>
                <input
                  type="text"
                  required
                  value={editForm.fullName}
                  onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                  style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #475569', backgroundColor: '#1e293b', color: '#fff' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem' }}>
                <span>الصفة</span>
                <input
                  type="text"
                  required
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #475569', backgroundColor: '#1e293b', color: '#fff' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem' }}>
                <span>رابط الصورة الشخصية</span>
                <input
                  type="text"
                  value={editForm.avatarUrl}
                  onChange={(e) => setEditForm({ ...editForm, avatarUrl: e.target.value })}
                  style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #475569', backgroundColor: '#1e293b', color: '#fff' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem' }}>
                <span>البريد الإلكتروني</span>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #475569', backgroundColor: '#1e293b', color: '#fff' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem', gridColumn: '1 / -1' }}>
                <span>أرقام الهاتف / الواتساب (افصل بين أكثر من رقم بفاصلة)</span>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #475569', backgroundColor: '#1e293b', color: '#fff' }}
                />
              </label>
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setEditingOriginalName(null)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '7px 12px',
                    borderRadius: 6,
                    border: '1px solid #64748b',
                    backgroundColor: 'transparent',
                    color: '#e2e8f0',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  <X size={15} />
                  <span>إلغاء</span>
                </button>
                <button
                  type="submit"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '7px 14px',
                    borderRadius: 6,
                    border: 'none',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontWeight: 700,
                  }}
                >
                  <Check size={15} />
                  <span>حفظ التعديل</span>
                </button>
              </div>
            </form>
          )}

          <ol className="candidate-contact-roster">
            {rosterCandidates.map((member, index) => {
              const isSelected =
                normalizeArabicName(selectedRosterName) === normalizeArabicName(member.fullName) ||
                normalizeArabicName(selectedRosterName) === normalizeArabicName(member.originalName) ||
                (Boolean(member.account?.userId) && candidateUserId === member.account?.userId)

              return (
                <li
                  key={member.originalName}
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
                      src={member.avatarUrl}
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
                          fontSize: '1.02rem',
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
                          fontSize: '0.88rem',
                          opacity: 0.92,
                          wordBreak: 'normal',
                          overflowWrap: 'normal',
                          whiteSpace: 'normal',
                          lineHeight: 1.4,
                        }}
                      >
                        {member.title}
                      </span>
                      {member.email && (
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.82rem',
                            opacity: 0.85,
                            wordBreak: 'break-word',
                          }}
                        >
                          {member.email}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        startEditingMember(member.originalName, {
                          fullName: member.fullName,
                          title: member.title,
                          avatarUrl: member.avatarUrl,
                          email: member.email,
                          phones: member.phones,
                        })
                      }
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '6px 10px',
                        borderRadius: 8,
                        border: '1px solid rgba(148, 163, 184, 0.45)',
                        backgroundColor: 'rgba(30, 41, 59, 0.85)',
                        color: '#ffffff',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <Pencil size={13} />
                      <span>تعديل</span>
                    </button>
                  </div>

                  {member.phones.length > 0 && (
                    <div className="mt-1 flex flex-col gap-2 w-full">
                      {member.phones.map((rawPhone, idx) => {
                        const cleanPhone = rawPhone.replace(/\s+/g, "");
                        const waNumber = toWhatsappNumber(cleanPhone);
                        const hasMultiplePhones = member.phones.length > 1;
                        const labelSuffix = hasMultiplePhones ? ` ${idx + 1}` : "";

                        return (
                          <div
                            key={`${cleanPhone}-${idx}`}
                            className="flex flex-wrap items-center gap-2"
                          >
                            <a
                              href={`tel:${cleanPhone}`}
                              dir="ltr"
                              style={{ color: '#ffffff' }}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
                            >
                              <Phone size={13} />
                              <span>اتصال{labelSuffix}: {cleanPhone}</span>
                            </a>
                            {waNumber && (
                              <a
                                href={`https://wa.me/${waNumber}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                dir="ltr"
                                style={{ color: '#ffffff' }}
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
                              >
                                <MessageCircle size={13} />
                                <span>واتساب{labelSuffix}: +{waNumber}</span>
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* قسم الأسئلة والتفاعل الخاص بكل عضو */}
                  <div
                    style={{
                      marginTop: 4,
                      paddingTop: 10,
                      borderTop: '1px solid rgba(148, 163, 184, 0.25)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, opacity: 0.95 }}>
                        الأسئلة الموجهة للعضو ({member.memberSubmissions.length.toLocaleString('ar-EG')})
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectCandidate(member.fullName, member.account?.userId)}
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          padding: '5px 10px',
                          borderRadius: 8,
                          border: '1px solid currentColor',
                          cursor: 'pointer',
                        }}
                      >
                        {isSelected ? `محدد حالياً · ${member.fullName}` : `وجّه سؤالاً لـ ${member.fullName}`}
                      </button>
                    </div>

                    {member.memberSubmissions.length === 0 ? (
                      <p style={{ fontSize: '0.84rem', opacity: 0.85, margin: 0 }}>
                        لا توجد أسئلة منشورة موجهة إلى {member.fullName} حتى الآن.
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {member.memberSubmissions.map((item) => (
                          <div
                            key={item.id}
                            style={{
                              padding: '8px 10px',
                              borderRadius: 8,
                              backgroundColor: 'rgba(148, 163, 184, 0.12)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 4,
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: 6,
                                fontSize: '0.78rem',
                                opacity: 0.9,
                              }}
                            >
                              <span>{item.department}</span>
                              <span className={`status-badge status-${item.status}`}>
                                {statusLabels[item.status]}
                              </span>
                            </div>
                            <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                              {item.details}
                            </p>
                            {item.response && (
                              <div
                                style={{
                                  marginTop: 4,
                                  paddingTop: 4,
                                  borderTop: '1px dashed rgba(148, 163, 184, 0.3)',
                                  fontSize: '0.85rem',
                                }}
                              >
                                <strong>رد {item.responderName ?? member.fullName}: </strong>
                                <span>{item.response}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
          <button
            type="button"
            className={activeTargetLabel ? 'candidate-general-choice' : 'candidate-general-choice is-selected'}
            aria-pressed={!activeTargetLabel}
            onClick={handleSelectGeneral}
          >
            عام للقائمة
          </button>
          {candidates.length === 0 && <p className="candidate-roster-note">يجري تفعيل حسابات المرشحين من لوحة منسق القائمة. بعد إضافة البريد والصفة وواتساب لكل عضو وتفعيل حسابه، سيظهر خيار توجيه الرسالة إليه هنا.</p>}
        </div>
        <div className="section-heading" id="suggestion-form-anchor">
          <div><span className="kicker">مساحة مفتوحة للأفكار</span><h2>مقترحاتكم هي<br /><em>بداية التطوير.</em></h2></div>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>مرحباً بأعضاء النادي. شاركونا مقترح تطوير أو طلب عضو، وستتابع القائمة حالته وترد عليه. بيانات تواصلك لا تظهر في القائمة العامة.</p>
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
              <option value="" disabled>اختر من اللجان الـ ١٩</option>
              {committees.map((committee) => <option key={committee} value={committee}>{committee}</option>)}
            </select>
            <label htmlFor="candidate-select">توجيه السؤال إلى عضو محدد <span>(اختياري)</span></label>
            <select
              id="candidate-select"
              value={candidateUserId || (selectedRosterName ? `roster:${selectedRosterName}` : '')}
              onChange={(event) => {
                const val = event.target.value
                if (!val) {
                  setCandidateUserId('')
                  setSelectedRosterName('')
                } else if (val.startsWith('roster:')) {
                  setCandidateUserId('')
                  setSelectedRosterName(val.replace('roster:', ''))
                } else {
                  setCandidateUserId(val)
                  const found = candidates.find((c) => c.userId === val)
                  setSelectedRosterName(found?.fullName ?? '')
                }
              }}
            >
              <option value="">عام للقائمة</option>
              {rosterCandidates.map((member) =>
                member.account ? (
                  <option key={member.account.userId} value={member.account.userId}>
                    {member.fullName} · {member.title}
                  </option>
                ) : (
                  <option key={member.fullName} value={`roster:${member.fullName}`}>
                    {member.fullName} · {member.title}
                  </option>
                )
              )}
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
