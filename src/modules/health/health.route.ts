import fp from 'fastify-plugin'
import { z } from 'zod'

import { serviceUnavailableErrorSchema } from '@/shared/http/http-schemas'
import { buildRouteSchema } from '@/shared/http/route-schema'
import { routes } from '@/shared/http/routes'

import { getHealthController, getHealthDbController } from './health.controller'

const healthDataSchema = z.object({
  status: z.literal('ok'),
  timestamp: z.string(),
})

export default fp(async function healthRoutes(app) {
  app.get(
    routes.health,
    buildRouteSchema({
      tags: ['Health'],
      summary: 'Verifica a saúde da aplicação',
      successSchema: healthDataSchema,
    }),
    getHealthController
  )

  app.get(
    routes.healthDb,
    buildRouteSchema({
      tags: ['Health'],
      summary: 'Verifica a saúde do banco de dados',
      successSchema: healthDataSchema,
      extraResponses: {
        503: serviceUnavailableErrorSchema,
      },
    }),
    getHealthDbController
  )
})