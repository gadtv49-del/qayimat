import SiteHome from './site-home'
import { getPublicSubmissions } from '@/lib/submissions'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const submissions = await getPublicSubmissions()
  return <SiteHome initialSubmissions={submissions} />
}
