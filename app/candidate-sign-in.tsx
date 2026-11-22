'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

export function CandidateSignIn() {
  const router = useRouter()
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setError('')

    const result = mode === 'sign-in'
      ? await authClient.signIn.email({ email: email.trim(), password })
      : await authClient.signUp.email({ email: email.trim(), password, name: name.trim() })

    if (result.error) {
      setError(mode === 'sign-up'
        ? 'تعذر إنشاء الحساب. تأكد من أن البريد هو البريد المصرح به وأن كلمة المرور لا تقل عن ١٢ حرفاً.'
        : 'تعذر تسجيل الدخول. راجع البريد وكلمة المرور المصرح بهما.')
      setPending(false)
      return
    }

    router.replace('/candidate')
    router.refresh()
  }

  return (
    <main className="candidate-auth-shell" dir="rtl" lang="ar">
      <a className="candidate-back-link" href="/"><ArrowRight size={16} /> العودة إلى الموقع</a>
      <section className="candidate-auth-card">
        <div className="candidate-auth-icon"><ShieldCheck size={26} /></div>
        <span className="candidate-eyebrow">منطقة خاصة</span>
        <h1>لوحة القائمة للمراجعة والرد</h1>
        <p>تسجيل دخول آمن لمراجعة طلبات الأعضاء ومقترحاتهم والرد عليها.</p>
        <div className="candidate-auth-tabs" role="tablist" aria-label="طريقة الدخول">
          <button type="button" role="tab" aria-selected={mode === 'sign-in'} onClick={() => { setMode('sign-in'); setError('') }}>تسجيل الدخول</button>
          <button type="button" role="tab" aria-selected={mode === 'sign-up'} onClick={() => { setMode('sign-up'); setError('') }}>إنشاء الحساب</button>
        </div>
        <form onSubmit={submit}>
          {mode === 'sign-up' && <label>الاسم<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={100} /></label>}
          <label>البريد الإلكتروني<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required /></label>
          <label>كلمة المرور<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'} required minLength={12} /></label>
          {mode === 'sign-up' && <small className="candidate-password-help">الحساب متاح فقط للبريد المصرح به من المرشح. كلمة المرور ١٢ حرفاً على الأقل.</small>}
          {error && <p className="candidate-auth-error" role="alert">{error}</p>}
          <button className="candidate-primary-button" type="submit" disabled={pending}><LockKeyhole size={16} />{pending ? 'جارٍ التحقق...' : mode === 'sign-in' ? 'دخول آمن' : 'إنشاء حساب المرشح'}</button>
        </form>
      </section>
    </main>
  )
}
