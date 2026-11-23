import { betterAuth } from 'better-auth'
import { APIError } from 'better-auth/api'
import { pool, db } from '@/lib/db'
import { eq } from 'drizzle-orm'
import { candidateProfiles, memberSubmissions } from '@/lib/db/schema'

const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
const authSecret = process.env.BETTER_AUTH_SECRET

if (!authSecret || authSecret.length < 32) {
  throw new Error('BETTER_AUTH_SECRET must be configured with at least 32 characters.')
}

export const auth = betterAuth({
  database: pool,
  secret: authSecret,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.V0_RUNTIME_URL ?? 'http://localhost:3000'),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 12,
  },
  databaseHooks: {
    user: {
      create: {
        before: async (newUser) => {
          const email = newUser.email.trim().toLowerCase()
          if (adminEmail && email === adminEmail) return { data: newUser }
          const [invite] = await db.select({ userId: candidateProfiles.userId, fullName: candidateProfiles.fullName })
            .from(candidateProfiles).where(eq(candidateProfiles.email, email)).limit(1)
          if (!invite || !invite.userId.startsWith('pending:')) {
            throw new APIError('FORBIDDEN', { message: 'This account is not authorized.' })
          }
          return { data: { ...newUser, name: invite.fullName } }
        },
        after: async (newUser) => {
          const email = newUser.email.trim().toLowerCase()
          if (adminEmail && email === adminEmail) {
            await db.insert(candidateProfiles).values({
              userId: newUser.id,
              fullName: newUser.name,
              title: 'منسق القائمة',
              email,
              role: 'admin',
              whatsapp: '201005111050',
            }).onConflictDoNothing()
            return
          }
          const [invite] = await db.select({ userId: candidateProfiles.userId })
            .from(candidateProfiles).where(eq(candidateProfiles.email, email)).limit(1)
          if (!invite) return
          await db.update(candidateProfiles).set({ userId: newUser.id, updatedAt: new Date() })
            .where(eq(candidateProfiles.userId, invite.userId))
          await db.update(memberSubmissions).set({ candidateUserId: newUser.id })
            .where(eq(memberSubmissions.candidateUserId, invite.userId))
        },
      },
    },
  },
  trustedOrigins: [
    ...(process.env.NODE_ENV === 'development'
      ? [
          'http://localhost:3000',
          ...(process.env.V0_RUNTIME_URL ? [process.env.V0_RUNTIME_URL] : []),
          ...(process.env.V0_DEV_APP_URL ? [process.env.V0_DEV_APP_URL] : []),
          ...(process.env.V0_BUILD_URL ? [process.env.V0_BUILD_URL] : []),
          ...(process.env.V0_SANDBOX_URL ? [process.env.V0_SANDBOX_URL] : []),
        ]
      : []),
    ...(process.env.NODE_ENV === 'production'
      ? [
          ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
          ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
            : []),
        ]
      : []),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  ...(process.env.NODE_ENV === 'development'
    ? {
        advanced: {
          defaultCookieAttributes: {
            sameSite: 'none' as const,
            secure: true,
          },
        },
      }
    : {}),
})
