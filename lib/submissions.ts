import { and, desc, ne, notLike } from 'drizzle-orm'
import { db } from '@/lib/db'
import { candidateProfiles, memberSubmissions } from '@/lib/db/schema'
import type { CandidateSummary, PublicSubmission } from '@/lib/submission-types'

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
      candidateUserId: memberSubmissions.candidateUserId,
      responderName: memberSubmissions.responderName,
      responderTitle: memberSubmissions.responderTitle,
      respondedAt: memberSubmissions.respondedAt,
    })
      .from(memberSubmissions)
      .orderBy(desc(memberSubmissions.createdAt))
      .limit(100)

    const profiles = await db.select({
      userId: candidateProfiles.userId,
      fullName: candidateProfiles.fullName,
      title: candidateProfiles.title,
      whatsapp: candidateProfiles.whatsapp,
    }).from(candidateProfiles)
    const profileMap = new Map(profiles.map((profile) => [profile.userId, profile]))

    return rows.map((row) => {
      const candidate = row.candidateUserId ? profileMap.get(row.candidateUserId) : undefined
      return {
        ...row,
        kind: row.kind as PublicSubmission['kind'],
        status: row.status as PublicSubmission['status'],
        createdAt: row.createdAt.toISOString(),
        respondedAt: row.respondedAt?.toISOString() ?? null,
        candidateName: candidate?.fullName ?? null,
        candidateTitle: candidate?.title ?? null,
        candidateWhatsapp: candidate?.whatsapp ?? null,
      }
    })
  } catch {
    return []
  }
}

export async function getPublicCandidates(): Promise<CandidateSummary[]> {
  try {
    const rows = await db.select({
      userId: candidateProfiles.userId,
      fullName: candidateProfiles.fullName,
      title: candidateProfiles.title,
      whatsapp: candidateProfiles.whatsapp,
      imageUrl: candidateProfiles.imageUrl,
    }).from(candidateProfiles).where(notLike(candidateProfiles.userId, 'pending:%')).orderBy(candidateProfiles.fullName)
    return rows
  } catch {
    return []
  }
}
