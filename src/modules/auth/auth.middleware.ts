import type { FastifyRequest } from 'fastify'

import { getSessionFromRequest } from '@/modules/auth/auth-session'
import { UnauthorizedError } from '@/shared/errors/http-errors'

export async function requireAuth(request: FastifyRequest) {
  const session = await getSessionFromRequest(request)

  if (!session) {
    throw new UnauthorizedError()
  }

  request.userSession = session
}
