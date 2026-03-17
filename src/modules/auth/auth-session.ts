import { fromNodeHeaders } from 'better-auth/node'
import type { FastifyRequest } from 'fastify'

import { auth } from '@/lib/auth'

export async function getSessionFromRequest(request: FastifyRequest) {
  return auth.api.getSession({
    headers: fromNodeHeaders(request.raw.headers),
  })
}