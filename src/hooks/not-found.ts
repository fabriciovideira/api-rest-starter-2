import type { FastifyInstance } from 'fastify'

import { errorCodes } from '@/shared/errors/error-codes'

export function setNotFoundHandler(app: FastifyInstance) {
  app.setNotFoundHandler((request, reply) => {
    return reply.status(404).send({
      success: false,
      message: `Route ${request.method} ${request.url} not found.`,
      code: errorCodes.notFound,
    })
  })
}