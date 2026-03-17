import type { FastifyReply, FastifyRequest } from 'fastify'

import { successResponse } from '@/shared/http/response'

export async function getMeController(request: FastifyRequest, reply: FastifyReply) {
  const user = request.userSession?.user

  return reply.status(200).send(
    successResponse(
      {
        user: user
          ? {
              id: user.id,
              name: user.name,
              email: user.email,
              emailVerified: user.emailVerified,
              image: user.image,
            }
          : null,
        session: request.userSession?.session
          ? {
              id: request.userSession.session.id,
              expiresAt: request.userSession.session.expiresAt,
            }
          : null,
        timestamp: new Date().toISOString(),
      },
      'Authenticated user retrieved successfully.',
    ),
  )
}
