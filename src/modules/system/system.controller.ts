import type { FastifyReply, FastifyRequest } from 'fastify'

import { successResponse } from '@/shared/http/response'

export async function getProtectedController(request: FastifyRequest, reply: FastifyReply) {
  return reply.status(200).send(
    successResponse(
      {
        authenticated: true,
        user: request.userSession?.user ?? null,
        timestamp: new Date().toISOString(),
      },
      'Protected route accessed successfully.',
    ),
  )
}
