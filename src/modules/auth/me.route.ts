import fp from 'fastify-plugin'

import { requireAuth } from '@/modules/auth/auth.middleware'
import { getMeController } from '@/modules/auth/me.controller'
import { meResponseSchema } from '@/modules/auth/me.schema'
import { buildRouteSchema } from '@/shared/http/route-schema'
import { routes } from '@/shared/http/routes'

export default fp(async function meRoutes(app) {
  app.get(
    routes.me,
    {
      ...buildRouteSchema({
        tags: ['Auth'],
        summary: 'Retorna dados do usuário autenticado',
        successSchema: meResponseSchema,
      }),
      preHandler: [requireAuth],
    },
    getMeController,
  )
})
