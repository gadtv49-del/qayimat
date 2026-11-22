import { notFound, redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { CandidateDashboard } from './dashboard'
import { auth } from '@/lib/auth'
import { getCandidateSubmissions } from '@/app/actions/submissions'
import type { AdminSubmission } from '@/lib/submission-types'

export default async function CandidatePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/candidate/sign-in')

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!adminEmail || session.user.email.trim().toLowerCase() !== adminEmail) notFound()

  const rows = await getCandidateSubmissions()
  const items: AdminSubmission[] = rows.map((row) => ({
    ...row,
    kind: row.kind as AdminSubmission['kind'],
    status: row.status as AdminSubmission['status'],
    createdAt: row.createdAt.toISOString(),
  }))

  return <CandidateDashboard initialItems={items} />
}
