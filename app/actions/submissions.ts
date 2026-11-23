'use server'

import { desc, eq, isNull, or } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { candidateProfiles, memberSubmissions } from '@/lib/db/schema'
import { committees } from '@/lib/committees'
import type { SubmissionKind, SubmissionStatus } from '@/lib/submission-types'
import { submissionStatuses } from '@/lib/submission-types'

export type NewSubmissionInput = {
  kind: SubmissionKind
  department: string
  name: string
  contact: string
  details: string
  candidateUserId?: string | null
  website?: string
}

async function currentProfile() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  const [profile] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, session.user.id)).limit(1)
  return profile ?? null
}

export async function createSubmission(input: NewSubmissionInput) {
  const kind = input?.kind
  const department = typeof input?.department === 'string' ? input.department.trim() : ''
  const name = typeof input?.name === 'string' ? input.name.trim() : ''
  const contact = typeof input?.contact === 'string' ? input.contact.trim() : ''
  const details = typeof input?.details === 'string' ? input.details.trim() : ''
  const candidateUserId = typeof input?.candidateUserId === 'string' && input.candidateUserId ? input.candidateUserId : null
  const honeypot = typeof input?.website === 'string' ? input.website.trim() : ''

  if (honeypot) return { success: true, message: 'وصلت مشاركتك، شكراً لك.', candidate: null }
  if (kind !== 'suggestion' && kind !== 'member_request') return { success: false, message: 'اختر نوع المشاركة.' }
  if (!committees.includes(department)) return { success: false, message: 'اختر لجنة أو قسماً من القائمة.' }
  if (candidateUserId) {
    const [candidate] = await db.select({ userId: candidateProfiles.userId }).from(candidateProfiles).where(eq(candidateProfiles.userId, candidateUserId)).limit(1)
    if (!candidate) return { success: false, message: 'عضو القائمة المحدد غير متاح.' }
  }
  if (name.length < 2 || name.length > 100) return { success: false, message: 'اكتب اسماً صحيحاً لا يتجاوز ١٠٠ حرف.' }
  const atIndex = contact.indexOf('@')
  const validEmail = atIndex > 0 && contact.lastIndexOf('.') > atIndex + 1 && !contact.includes(' ')
  const phoneDigits = [...contact].filter((character) => character >= '0' && character <= '9').length
  const validPhone = phoneDigits >= 6 && [...contact].every((character) => '0123456789+() -'.includes(character))
  if (contact.length > 120 || (!validEmail && !validPhone)) return { success: false, message: 'أدخل بريداً إلكترونياً صحيحاً أو رقم هاتف صالحاً.' }
  if (details.length < 8 || details.length > 2000) return { success: false, message: 'اكتب التفاصيل في نطاق ٨ إلى ٢٠٠٠ حرف.' }

  try {
    await db.insert(memberSubmissions).values({ kind, department, name, contact, details, candidateUserId })
    const [candidate] = candidateUserId
      ? await db.select({ fullName: candidateProfiles.fullName, whatsapp: candidateProfiles.whatsapp })
        .from(candidateProfiles).where(eq(candidateProfiles.userId, candidateUserId)).limit(1)
      : []
    revalidatePath('/')
    revalidatePath('/candidate')
    return { success: true, message: 'وصلت مشاركتك بنجاح. بيانات تواصلك سرية وتظهر فقط لفريق القائمة المخول.', candidate }
  } catch {
    return { success: false, message: 'تعذر حفظ المشاركة الآن. حاول مرة أخرى بعد قليل.' }
  }
}

export async function addCandidate(input: { fullName: string; title: string; email: string; whatsapp: string }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return { success: false, message: 'يلزم تسجيل الدخول.' }
  const [admin] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, session.user.id)).limit(1)
  if (admin?.role !== 'admin') return { success: false, message: 'غير مصرح بهذا الإجراء.' }

  const fullName = input.fullName.trim()
  const title = input.title.trim()
  const email = input.email.trim().toLowerCase()
  const whatsapp = input.whatsapp.replace(/\D/g, '')
  if (fullName.length < 2 || title.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === process.env.ADMIN_EMAIL?.trim().toLowerCase() || !/^\d{10,15}$/.test(whatsapp)) {
    return { success: false, message: 'راجع الاسم والصفة والبريد ورقم واتساب الدولي.' }
  }
  try {
    await db.insert(candidateProfiles).values({
      userId: `pending:${email}`, fullName, title, email, whatsapp, role: 'candidate',
    })
    revalidatePath('/')
    revalidatePath('/candidate')
    return { success: true, message: 'أُضيف العضو. يمكنه تفعيل حسابه من صفحة الدخول باستخدام البريد المضاف.' }
  } catch {
    return { success: false, message: 'البريد مسجل مسبقاً أو تعذر حفظ العضو.' }
  }
}

export async function updateCandidate(input: { userId: string; fullName: string; title: string; whatsapp: string }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return { success: false, message: 'يلزم تسجيل الدخول.' }
  const [admin] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, session.user.id)).limit(1)
  if (admin?.role !== 'admin') return { success: false, message: 'غير مصرح بهذا الإجراء.' }
  const userId = typeof input?.userId === 'string' ? input.userId : ''
  const fullName = typeof input?.fullName === 'string' ? input.fullName.trim() : ''
  const title = typeof input?.title === 'string' ? input.title.trim() : ''
  const whatsapp = typeof input?.whatsapp === 'string' ? input.whatsapp.replace(/\D/g, '') : ''
  if (!userId || fullName.length < 2 || fullName.length > 100 || title.length < 2 || title.length > 120 || !/^\d{10,15}$/.test(whatsapp)) {
    return { success: false, message: 'راجع الاسم والصفة ورقم واتساب الدولي.' }
  }
  await db.update(candidateProfiles).set({ fullName, title, whatsapp, updatedAt: new Date() })
    .where(eq(candidateProfiles.userId, userId))
  revalidatePath('/')
  revalidatePath('/candidate')
  return { success: true, message: 'تم تحديث بيانات العضو.' }
}

export async function updateSubmission(input: { id: number; status: SubmissionStatus; response: string }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return { success: false, message: 'انتهت جلسة الدخول.' }
  const [profile] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, session.user.id)).limit(1)
  if (!profile) return { success: false, message: 'حسابك غير مرتبط بعضوية القائمة.' }
  const id = Number(input?.id)
  const response = typeof input?.response === 'string' ? input.response.trim() : ''
  const status = input?.status
  if (!Number.isInteger(id) || id < 1 || !submissionStatuses.includes(status) || response.length > 2000) {
    return { success: false, message: 'راجع الحالة والرد قبل الحفظ.' }
  }
  const [submission] = await db.select({ candidateUserId: memberSubmissions.candidateUserId })
    .from(memberSubmissions).where(eq(memberSubmissions.id, id)).limit(1)
  if (!submission) return { success: false, message: 'المشاركة غير موجودة.' }
  if (profile.role !== 'admin' && submission.candidateUserId && submission.candidateUserId !== profile.userId) {
    return { success: false, message: 'هذا السؤال موجّه لعضو آخر.' }
  }
  await db.update(memberSubmissions).set({
    status: response.length >= 2 ? 'replied' : status,
    ...(response.length >= 2 ? {
      response,
      respondedAt: new Date(),
      responderUserId: profile.userId,
      responderName: profile.fullName,
      responderTitle: profile.title,
    } : {}),
  }).where(eq(memberSubmissions.id, id))
  revalidatePath('/')
  revalidatePath('/candidate')
  return { success: true, message: 'تم اعتماد ونشر الرد.' }
}

export async function getCandidateSubmissions() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  const [profile] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, session.user.id)).limit(1)
  if (!profile) throw new Error('Unauthorized')
  const filter = profile.role === 'admin'
    ? undefined
    : or(eq(memberSubmissions.candidateUserId, profile.userId), isNull(memberSubmissions.candidateUserId))
  return db.select().from(memberSubmissions)
    .where(filter)
    .orderBy(desc(memberSubmissions.createdAt))
}

export async function getDashboardContext() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  const [profile] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, session.user.id)).limit(1)
  if (!profile) throw new Error('Unauthorized')
  const candidates = await db.select().from(candidateProfiles).orderBy(candidateProfiles.fullName)
  return { profile, candidates }
}
