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
        text: 'حدث خطأ في الاتصال.
