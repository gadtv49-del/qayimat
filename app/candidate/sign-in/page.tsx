import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { CandidateSignIn } from '@/app/candidate-sign-in'
import { auth } from '@/lib/auth'

export default async function CandidateSignInPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user && session.user.email.trim().toLowerCase() === process.env.ADMIN_EMAIL?.trim().toLowerCase()) {
    redirect('/candidate')
  }
  return <CandidateSignIn />
}
