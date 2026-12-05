'use client'

import { useState } from 'react'
import { Mail, MessageCircle, Phone, Send, Users } from 'lucide-react'
import type { CandidateSummary, PublicSubmission } from '@/lib/submission-types'

type LegacyCandidate = {
  id: string
  number: string
  name: string
  role: string
  email?: string
  phones: string[]
  image?: string
}

const LEGACY_CANDIDATES: LegacyCandidate[] = [
  {
    id: 'cand-1',
    number: '01',
    name: 'محمد الهوبي',
    role: 'رئيس مجلس الإدارة',
    phones: ['01013943473', '01222911783'],
    image: '/mohamed-elhoby.jpg',
  },
  {
    id: 'cand-2',
    number: '02',
    name: 'أحمد هيبة',
    role: 'نائب رئيس مجلس الإدارة',
    phones: ['01118881744'],
    image: '/ahmed-heba.jpg',
  },
  {
    id: 'cand-3',
    number: '03',
    name: 'سيد دياب',
    role: 'أمين الصندوق',
    phones: ['01002719978'],
    image: '/sayed-diab.jpg',
  },
  {
    id: 'cand-4',
    number: '04',
    name: 'محمد طارق',
    role: 'عضو',
    phones: ['01050755572', '01205745684'],
    image: '/mohamed-tarek.jpg',
  },
  {
    id: 'cand-5',
    number: '05',
    name: 'حسام سمير',
    role: 'عضو',
    phones: ['01002453592'],
    image: '/hossam-samir.jpg',
  },
  {
    id: 'cand-6',
    number: '06',
    name: 'ياسين الفقي',
    role: 'عضو',
    email: 'yasso.elfeky@gmail.com',
    phones: ['01006044199'],
    image: '/yassin-elfeky.jpg',
  },
  {
    id: 'cand-7',
    number: '07',
    name: 'احمد جاد',
    role: 'عضو',
    email: 'gadtv49@gmail.com',
    phones: ['01005111050', '01029955635', '01157060640'],
    image: '/ahmed-gad.jpg',
  },
  {
    id: 'cand-8',
    number: '08',
    name: 'حسن بهي',
    role: 'عضو',
    phones: ['01091112368'],
    image: '/hassan-bahy.jpg',
  },
  {
    id: 'cand-9',
    number: '09',
    name: 'محمد فاروق',
    role: 'عضو',
    phones: ['01007818579'],
    image: '/mohamed-farouk.jpg',
  },
]

function normalizePhoneForWhatsApp(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('20')) return digits
  if (digits.startsWith('0')) return `2${digits}`
  return `20${digits}`
}

export function CandidateContactSection({
  candidates,
  initialSubmissions,
}: {
  candidates: CandidateSummary[]
  initialSubmissions: PublicSubmission[]
}) {
  const [submissions, setSubmissions] = useState<PublicSubmission[]>(initialSubmissions)
  const [selectedCandidateName, setSelectedCandidateName] = useState<string>('محمد الهوبي')
  const [senderName, setSenderName] = useState('')
  const [senderPhone, setSenderPhone] = useState('')
  const [messageText, setMessageText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  const displayCandidates: LegacyCandidate[] = LEGACY_CANDIDATES.map((legacy) => {
    const matched = candidates.find(
      (c) => c.name?.trim() === legacy.name || c.fullName?.trim() === legacy.name
    )
    const dynamicImage =
      (matched as { image?: string; avatar?: string } | undefined)?.image ??
      (matched as { image?: string; avatar?: string } | undefined)?.avatar
    const dynamicEmail =
      (matched as { email?: string } | undefined)?.email?.trim() || legacy.email

    return {
      ...legacy,
      id: matched?.id ?? matched?.userId ?? legacy.id,
      email: dynamicEmail,
      image: legacy.image ?? dynamicImage,
    }
  })

  async function handleSendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!messageText.trim()) {
      setFeedbackMessage({
        type: 'error',
        text: 'من فضلك اكتب رسالتك أو سؤالك أولاً.',
      })
      return
    }

    setSubmitting(true)
    setFeedbackMessage(null)

    try {
      const target = displayCandidates.find((c) => c.name === selectedCandidateName)
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'candidate_question',
          authorName: senderName.trim() || 'عضو بالنادي',
          authorPhone: senderPhone.trim(),
          targetCandidateId: target?.id ?? '',
          targetCandidateName: selectedCandidateName,
          title: `رسالة إلى ${selectedCandidateName}`,
          details: messageText.trim(),
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setFeedbackMessage({
          type: 'error',
          text:
            data?.error ||
            'تعذر إرسال الرسالة حالياً. يمكنك التواصل مباشرة عبر الهاتف أو واتساب.',
        })
        return
      }

      if (data?.submission) {
        setSubmissions((prev) => [data.submission, ...prev])
      }

      setSenderName('')
      setSenderPhone('')
      setMessageText('')
      setFeedbackMessage({
        type: 'success',
        text: `تم إرسال رسالتك إلى ${selectedCandidateName} بنجاح.`,
      })
    } catch {
      setFeedbackMessage({
        type: 'error',
        text: 'حدث خطأ في الاتصال. حاول مرة أخرى.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="section" id="candidate-contact" aria-labelledby="candidate-contact-heading">
      <style>{`
        #candidate-contact .send-message-btn,
        #candidate-contact .send-message-btn *,
        #candidate-contact .send-message-btn span,
        #candidate-contact .send-message-btn svg {
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
          opacity: 1 !important;
        }
        #candidate-contact .member-email-pill,
        #candidate-contact .member-email-pill *,
        #candidate-contact .member-email-pill span,
        #candidate-contact .member-email-pill svg {
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
          opacity: 1 !important;
        }
      `}</style>

      <div className="section-heading">
        <div>
          <span className="kicker">
            <Users size={15} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '6px' }} />
            أعضاء قائمة التغيير والتطوير
          </span>
          <h2 id="candidate-contact-heading">
            تواصل مع <em>مرشحك</em>
          </h2>
        </div>
        <p>
          اختر عضواً لتوجيه سؤالك أو مقترحك إليه مباشرة، أو أرسل رسالة عامة للقائمة. تُعرض الإجابات باسم صاحب
          الحساب وصفته.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {displayCandidates.map((candidate) => {
          const memberQuestions = submissions.filter(
            (item) =>
              item.targetCandidateId === candidate.id ||
              item.targetCandidateName === candidate.name ||
              item.candidateName === candidate.name
          )

          return (
            <article
              key={candidate.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid rgba(15, 23, 42, 0.14)',
                borderRadius: 16,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                      flexShrink: 0,
                    }}
                  >
                    {candidate.image && (
                      <img
                        src={candidate.image}
                        alt={candidate.name}
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          objectFit: 'cover',
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <span
                      style={{
                        backgroundColor: '#0f2942',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        padding: '3px 9px',
                        borderRadius: 6,
                        lineHeight: 1.2,
                      }}
                    >
                      {candidate.number}
                    </span>
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 800, color: '#0f172a' }}>
                      {candidate.name}
                    </h3>
                    <p style={{ margin: '2px 0 0', fontSize: '0.92rem', color: '#475569', fontWeight: 600 }}>
                      {candidate.role}
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {candidate.email && (
                  <a
                    href={`mailto:${candidate.email}`}
                    className="member-email-pill"
                    aria-label={`مراسلة ${candidate.name} عبر البريد الإلكتروني ${candidate.email}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      backgroundColor: '#860f1b',
                      color: '#ffffff',
                      padding: '9px 14px',
                      borderRadius: 999,
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                    }}
                  >
                    <Mail size={15} color="#ffffff" />
                    <span dir="ltr">{candidate.email}</span>
                  </a>
                )}

                {candidate.phones.map((phone, idx) => {
                  const wa = normalizePhoneForWhatsApp(phone)
                  const multi = candidate.phones.length > 1
                  const callLabel = multi ? `اتصال ${idx + 1}: ${phone}` : `اتصال: ${phone}`
                  const waLabel = multi ? `واتساب ${idx + 1}: +${wa}` : `واتساب: +${wa}`

                  return (
                    <div key={phone} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <a
                        href={`tel:${phone}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          backgroundColor: '#1e3a8a',
                          color: '#ffffff',
                          padding: '9px 14px',
                          borderRadius: 999,
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          textDecoration: 'none',
                        }}
                      >
                        <Phone size={15} color="#ffffff" />
                        <span dir="ltr">{callLabel}</span>
                      </a>
                      <a
                        href={`https://wa.me/${wa}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          backgroundColor: '#16a34a',
                          color: '#ffffff',
                          padding: '9px 14px',
                          borderRadius: 999,
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          textDecoration: 'none',
                        }}
                      >
                        <MessageCircle size={15} color="#ffffff" />
                        <span dir="ltr">{waLabel}</span>
                      </a>
                    </div>
                  )
                })}
              </div>

              <div style={{ borderTop: '1px solid rgba(15, 23, 42, 0.1)', paddingTop: 12 }}>
                <h4 style={{ margin: '0 0 8px', fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>
                  الأسئلة الموجهة للعضو ({memberQuestions.length.toLocaleString('ar-EG')})
                </h4>
                {memberQuestions.length === 0 ? (
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>
                    لا توجد أسئلة منشورة موجهة إلى {candidate.name} حتى الآن.
                  </p>
                ) : (
                  <ul style={{ margin: 0, paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {memberQuestions.map((item) => (
                      <li key={item.id} style={{ fontSize: '0.92rem', color: '#1e293b' }}>
                        <strong>{item.authorName || 'عضو بالنادي'}: </strong>
                        <span>{item.details}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <form
        className="contact-message-form"
        onSubmit={handleSendMessage}
        style={{
          marginTop: 20,
          backgroundColor: '#ffffff',
          border: '1px solid rgba(15, 23, 42, 0.14)',
          borderRadius: 16,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#0f2942' }}>
          إرسال رسالة أو سؤال
        </h4>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>اختر العضو</span>
          <select
            value={selectedCandidateName}
            onChange={(e) => setSelectedCandidateName(e.target.value)}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(15, 23, 42, 0.2)',
              backgroundColor: '#f8fafc',
              color: '#0f172a',
              fontSize: '0.95rem',
            }}
          >
            {displayCandidates.map((c) => (
              <option key={c.id} value={c.name}>
                {c.number} - {c.name} ({c.role})
              </option>
            ))}
          </select>
        </label>

        <div
          className="form-row"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>الاسم</span>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="اكتب اسمك (اختياري)"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid rgba(15, 23, 42, 0.2)',
                backgroundColor: '#f8fafc',
                color: '#0f172a',
                fontSize: '0.95rem',
              }}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>رقم الهاتف</span>
            <input
              type="tel"
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value)}
              placeholder="رقم الهاتف للتواصل"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid rgba(15, 23, 42, 0.2)',
                backgroundColor: '#f8fafc',
                color: '#0f172a',
                fontSize: '0.95rem',
              }}
            />
          </label>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>الرسالة أو السؤال</span>
          <textarea
            rows={4}
            required
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={`اكتب رسالتك أو استفسارك إلى ${selectedCandidateName}...`}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(15, 23, 42, 0.2)',
              backgroundColor: '#f8fafc',
              color: '#0f172a',
              fontSize: '0.95rem',
              resize: 'vertical',
            }}
          />
        </label>

        {feedbackMessage && (
          <div
            role="status"
            className={
              feedbackMessage.type === 'success'
                ? 'form-feedback is-success'
                : 'form-feedback is-error'
            }
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              fontSize: '0.9rem',
              fontWeight: 700,
              backgroundColor: feedbackMessage.type === 'success' ? '#dcfce7' : '#fee2e2',
              color: feedbackMessage.type === 'success' ? '#166534' : '#991b1b',
            }}
          >
            {feedbackMessage.text}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary send-message-btn"
          disabled={submitting}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            minHeight: 50,
            backgroundColor: '#0f2942',
            color: '#ffffff',
            WebkitTextFillColor: '#ffffff',
            border: '2px solid #bd9140',
            borderRadius: 12,
            padding: '13px 18px',
            fontWeight: 900,
            fontSize: '1.05rem',
            letterSpacing: '0.01em',
            cursor: submitting ? 'not-allowed' : 'pointer',
            opacity: submitting ? 0.75 : 1,
            boxShadow: '0 8px 20px rgba(15, 41, 66, 0.24)',
          }}
        >
          <Send size={18} color="#ffffff" style={{ color: '#ffffff', flexShrink: 0 }} />
          <span
            style={{
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              fontWeight: 900,
              fontSize: '1.05rem',
              opacity: 1,
            }}
          >
            {submitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
          </span>
        </button>
      </form>
    </section>
  )
}
