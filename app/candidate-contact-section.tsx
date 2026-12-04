'use client'

import { useState } from 'react'
import { MessageCircle, Phone, Send, UserCheck, Users } from 'lucide-react'
import type { CandidateSummary, PublicSubmission } from '@/lib/submission-types'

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
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
    candidates[0]?.id ?? ''
  )
  const [senderName, setSenderName] = useState('')
  const [senderPhone, setSenderPhone] = useState('')
  const [messageText, setMessageText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)
  const [submissions, setSubmissions] = useState<PublicSubmission[]>(initialSubmissions)

  const selectedCandidate =
    candidates.find((c) => c.id === selectedCandidateId) ?? candidates[0]

  const candidateQuestions = submissions.filter((item) => {
    if (!selectedCandidate) return false
    return (
      item.targetCandidateId === selectedCandidate.id ||
      item.targetCandidateName === selectedCandidate.name
    )
  })

  async function handleSendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedCandidate || !messageText.trim()) {
      setFeedbackMessage({
        type: 'error',
        text: 'من فضلك اختر المرشح واكتب رسالتك أو سؤالك أولاً.',
      })
      return
    }

    setSubmitting(true)
    setFeedbackMessage(null)

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'candidate_question',
          authorName: senderName.trim() || 'عضو بالنادي',
          authorPhone: senderPhone.trim(),
          targetCandidateId: selectedCandidate.id,
          targetCandidateName: selectedCandidate.name,
          title: `رسالة إلى ${selectedCandidate.name}`,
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
        text: `تم إرسال رسالتك إلى ${selectedCandidate.name} بنجاح.`,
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

  const whatsAppNumber = normalizePhoneForWhatsApp(selectedCandidate?.phone ?? '')

  return (
    <section className="section" id="candidate-contact" aria-labelledby="candidate-contact-heading">
      <div className="section-heading">
        <div>
          <span className="kicker">
            <Users size={15} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '6px' }} />
            التواصل المباشر مع أعضاء القائمة
          </span>
          <h2 id="candidate-contact-heading">
            تواصل مع <em>مرشحك</em>
          </h2>
        </div>
        <p>اختر المرشح للتواصل المباشر عبر الهاتف أو واتساب أو إرسال سؤال أو رسالة.</p>
      </div>

      <div className="candidate-selector-grid" role="tablist" aria-label="قائمة المرشحين">
        {candidates.map((candidate) => {
          const isSelected = selectedCandidate?.id === candidate.id
          return (
            <button
              key={candidate.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={isSelected ? 'candidate-chip is-active' : 'candidate-chip'}
              onClick={() => {
                setSelectedCandidateId(candidate.id)
                setFeedbackMessage(null)
              }}
            >
              <UserCheck size={16} />
              <span>{candidate.name}</span>
            </button>
          )
        })}
      </div>

      {selectedCandidate && (
        <div className="candidate-contact-panel">
          <div className="candidate-profile-card">
            <div>
              <span className="candidate-role-badge">
                {selectedCandidate.role || 'مرشح بالقائمة'}
              </span>
              <h3>{selectedCandidate.name}</h3>
              {selectedCandidate.bio && <p>{selectedCandidate.bio}</p>}
            </div>

            <div className="candidate-direct-actions">
              {selectedCandidate.phone && (
                <a href={`tel:${selectedCandidate.phone}`} className="btn btn-secondary">
                  <Phone size={16} />
                  <span>اتصال هاتفي</span>
                </a>
              )}
              {whatsAppNumber && (
                <a
                  href={`https://wa.me/${whatsAppNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={16} />
                  <span>واتساب</span>
                </a>
              )}
            </div>
          </div>

          <form className="contact-message-form" onSubmit={handleSendMessage}>
            <h4>إرسال رسالة أو سؤال إلى {selectedCandidate.name}</h4>

            <div className="form-row">
              <label>
                <span>الاسم</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="اكتب اسمك (اختياري)"
                />
              </label>

              <label>
                <span>رقم الهاتف</span>
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="رقم الهاتف للتواصل"
                />
              </label>
            </div>

            <label>
              <span>الرسالة أو السؤال</span>
              <textarea
                rows={4}
                required
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={`اكتب رسالتك أو استفسارك إلى ${selectedCandidate.name}...`}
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
              >
                {feedbackMessage.text}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={16} />
              <span>{submitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}</span>
            </button>
          </form>

          {candidateQuestions.length > 0 && (
            <div className="candidate-questions-list">
              <h4>الأسئلة والرسائل المنشورة ({candidateQuestions.length})</h4>
              <ul>
                {candidateQuestions.map((item) => (
                  <li key={item.id}>
                    <strong>{item.authorName || 'عضو بالنادي'}</strong>
                    <p>{item.details}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
