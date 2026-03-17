import fp from 'fastify-plugin'
import { z } from 'zod'

import { requireAuth } from '@/modules/auth/auth.middleware'
import { getProtectedController } from '@/modules/system/system.controller'
import { buildRouteSchema } from '@/shared/http/route-schema'
import { routes } from '@/shared/http/routes'

const protectedDataSchema = z.object({
  authenticated: z.literal(true),
  user: z.unknown().nullable(),
  timestamp: z.string(),
})

export default fp(async function systemRoutes(app) {
  app.get(
    routes.systemProtected,
    {
      ...buildRouteSchema({
        tags: ['System'],
        summary: 'Valida acesso autenticado à API',
        successSchema: protectedDataSchema,
      }),
      preHandler: [requireAuth],
    },
    getProtectedController,
  )
})
