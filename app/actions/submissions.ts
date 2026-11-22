'use server'

import { desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { memberSubmissions } from '@/lib/db/schema'
import { committees } from '@/lib/committees'
import type { SubmissionKind, SubmissionStatus } from '@/lib/submission-types'
import { submissionStatuses } from '@/lib/submission-types'

export type NewSubmissionInput = {
  kind: SubmissionKind
  department: string
  name: string
  contact: string
  details: string
  website?: string
}

export async function createSubmission(input: NewSubmissionInput) {
  const kind = input?.kind
  const department = typeof input?.department === 'string' ? input.department.trim() : ''
  const name = typeof input?.name === 'string' ? input.name.trim() : ''
  const contact = typeof input?.contact === 'string' ? input.contact.trim() : ''
  const details = typeof input?.details === 'string' ? input.details.trim() : ''
  const honeypot = typeof input?.website === 'string' ? input.website.trim() : ''

  if (honeypot) return { success: true, message: 'وصلت مشاركتك، شكراً لك.' }
  if (kind !== 'suggestion' && kind !== 'member_request') {
    return { success: false, message: 'اختر نوع المشاركة.' }
  }
  if (!committees.includes(department)) return { success: false, message: 'اختر لجنة أو قسماً من القائمة.' }
  if (name.length < 2 || name.length > 100) return { success: false, message: 'اكتب اسماً صحيحاً لا يتجاوز ١٠٠ حرف.' }
  const atIndex = contact.indexOf('@')
  const validEmail = atIndex > 0 && contact.lastIndexOf('.') > atIndex + 1 && !contact.includes(' ')
  const phoneDigits = [...contact].filter((character) => character >= '0' && character <= '9').length
  const validPhone = phoneDigits >= 6 && [...contact].every((character) => '0123456789+() -'.includes(character))
  if (contact.length > 120 || (!validEmail && !validPhone)) {
    return { success: false, message: 'أدخل بريداً إلكترونياً صحيحاً أو رقم هاتف صالحاً.' }
  }
  if (details.length < 8 || details.length > 2000) return { success: false, message: 'اكتب التفاصيل في نطاق ٨ إلى ٢٠٠٠ حرف.' }

  try {
    await db.insert(memberSubmissions).values({ kind, department, name, contact, details })
    revalidatePath('/')
    revalidatePath('/candidate')
    return { success: true, message: 'وصلت مشاركتك بنجاح. ستظهر حالتها بعد اعتمادها للمشاركة.' }
  } catch {
    return { success: false, message: 'تعذر حفظ المشاركة الآن. حاول مرة أخرى بعد قليل.' }
  }
}

async function requireCandidate() {
  const session = await auth.api.getSession({ headers: await headers() })
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()

  if (!session?.user || !adminEmail || session.user.email.trim().toLowerCase() !== adminEmail) {
    throw new Error('غير مصرح لك بهذا الإجراء.')
  }
}

export async function updateSubmission(input: {
  id: number
  status: SubmissionStatus
  response: string
}) {
  await requireCandidate()
  const id = Number(input?.id)
  const status = input?.status
  const response = typeof input?.response === 'string' ? input.response.trim() : ''

  if (!Number.isInteger(id) || id < 1 || !submissionStatuses.includes(status)) {
    return { success: false, message: 'بيانات التحديث غير صحيحة.' }
  }
  if (response.length > 2000) return { success: false, message: 'يجب ألا يتجاوز الرد ٢٠٠٠ حرف.' }
  if (status === 'replied' && response.length < 2) {
    return { success: false, message: 'اكتب الرد قبل تغيير الحالة إلى تم الرد.' }
  }

  await db.update(memberSubmissions)
    .set({ status, response: response || null, respondedAt: response ? new Date() : null })
    .where(eq(memberSubmissions.id, id))

  revalidatePath('/')
  revalidatePath('/candidate')
  return { success: true, message: 'تم حفظ التحديث.' }
}

export async function getCandidateSubmissions() {
  await requireCandidate()
  return db.select().from(memberSubmissions).orderBy(desc(memberSubmissions.createdAt))
}
