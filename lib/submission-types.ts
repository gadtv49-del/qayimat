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
