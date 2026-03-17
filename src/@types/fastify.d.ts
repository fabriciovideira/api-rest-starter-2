import type { PrismaClient } from '@/generated/prisma/client/client'
import type { auth } from '@/lib/auth'

import 'fastify'

type Session = typeof auth.$Infer.Session

declare module 'fastify' {
  interface FastifyInstance {
    prisma: PrismaClient
  }

  interface FastifyRequest {
    userSession?: {
      user: {
        id: string
        name?: string | null
        email: string
        emailVerified?: boolean
        image?: string | null
      }
      session: {
        id: string
        expiresAt: Date | string
      }
    }
  }
}
