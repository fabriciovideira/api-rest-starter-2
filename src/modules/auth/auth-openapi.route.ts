import fp from 'fastify-plugin'

import { auth } from '@/lib/auth'

export default fp(async function authOpenApiRoutes(app) {
  app.get(
    '/api/auth/openapi.json',
    {
      schema: {
        hide: true,
      },
    },
    async () => {
      return auth.api.generateOpenAPISchema()
    }
  )
})