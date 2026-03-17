import type { FastifyReply, FastifyRequest } from 'fastify'

import { successResponse } from '@/shared/http/response'


export async function getHealthController(
  _request: FastifyRequest,
  reply: FastifyReply
) {
  return reply.status(200).send(
    successResponse(
      {
        status: 'ok',
        timestamp: new Date().toISOString(),
      },
      'Healthcheck realizado com sucesso.'
    )
  )
}

export async function getHealthDbController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    await request.server.prisma.$queryRaw`SELECT 1`

    return reply.status(200).send(
      successResponse(
        {
          status: 'ok',
          timestamp: new Date().toISOString(),
        },
        'Conexão com o banco de dados está OK.'
      )
    )
  } catch (error) {
    request.log.error(error)

    return reply.status(503).send(
      successResponse(
        {
          status: 'error',
          timestamp: new Date().toISOString(),
        },
        'Não foi possível conectar ao banco de dados.'
      )
    )
  }
}