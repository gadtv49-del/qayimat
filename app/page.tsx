import { Suspense } from 'react'
import { VisitorTracker } from '@/components/visitor-tracker'
import SiteHome from './site-home'
import { getPublicCandidates, getPublicSubmissions } from '@/lib/submissions'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const [submissions, candidates] = await Promise.all([getPublicSubmissions(), getPublicCandidates()])
  return (
    <>
      <Suspense fallback={null}>
        <VisitorTracker />
      </Suspense>
      <SiteHome initialSubmissions={submissions} candidates={candidates} />
    </>
  )
}
