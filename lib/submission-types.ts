export type SubmissionKind = 'suggestion' | 'member_request'
export type SubmissionStatus = 'under_review' | 'viewed' | 'in_progress' | 'replied'

export type PublicSubmission = {
  id: number
  kind: SubmissionKind
  department: string
  details: string
  status: SubmissionStatus
  response: string | null
  createdAt: string
  candidateUserId: string | null
  candidateName: string | null
  candidateTitle: string | null
  candidateWhatsapp: string | null
  responderName: string | null
  responderTitle: string | null
  respondedAt: string | null
}

export type CandidateSummary = {
  userId: string
  fullName: string
  title: string
  whatsapp: string
  imageUrl: string | null
}

export type AdminSubmission = PublicSubmission & {
  name: string
  contact: string
}

export const submissionStatuses: SubmissionStatus[] = [
  'under_review',
  'viewed',
  'in_progress',
  'replied',
]
