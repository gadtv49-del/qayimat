import { desc } from 'drizzle-orm'
import { db } from '@/lib/db'
import { memberSubmissions } from '@/lib/db/schema'
import type { PublicSubmission } from '@/lib/submission-types'

export async function getPublicSubmissions(): Promise<PublicSubmission[]> {
  try {
    const rows = await db.select({
      id: memberSubmissions.id,
      kind: memberSubmissions.kind,
      department: memberSubmissions.department,
      details: memberSubmissions.details,
      status: memberSubmissions.status,
      response: memberSubmissions.response,
      createdAt: memberSubmissions.createdAt,
    })
      .from(memberSubmissions)
      .orderBy(desc(memberSubmissions.createdAt))
      .limit(12)

    return rows.map((row) => ({
      ...row,
      kind: row.kind as PublicSubmission['kind'],
      status: row.status as PublicSubmission['status'],
      createdAt: row.createdAt.toISOString(),
    }))
  } catch {
    return []
  }
}
