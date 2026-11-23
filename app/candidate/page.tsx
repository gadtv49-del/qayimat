import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { CandidateDashboard } from './dashboard'
import { auth } from '@/lib/auth'
import { getCandidateSubmissions, getDashboardContext } from '@/app/actions/submissions'
import type { AdminSubmission } from '@/lib/submission-types'

export default async function CandidatePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/candidate/sign-in')

  const [rows, { profile, candidates }] = await Promise.all([getCandidateSubmissions(), getDashboardContext()])
  const items: AdminSubmission[] = rows.map((row) => ({
    ...row,
    kind: row.kind as AdminSubmission['kind'],
    status: row.status as AdminSubmission['status'],
    createdAt: row.createdAt.toISOString(),
    respondedAt: row.respondedAt?.toISOString() ?? null,
    candidateName: null,
    candidateTitle: null,
    candidateWhatsapp: null,
  }))
  const candidateItems = candidates.map(({ userId, fullName, title, whatsapp, imageUrl }) => ({ userId, fullName, title, whatsapp, imageUrl }))

  return <CandidateDashboard initialItems={items} profile={{ fullName: profile.fullName, title: profile.title, role: profile.role }} candidates={candidateItems} />
}
