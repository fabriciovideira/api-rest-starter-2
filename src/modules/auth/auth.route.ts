import fp from 'fastify-plugin'

import { auth } from '@/lib/auth'

export default fp(async function authRoutes(app) {
  app.all(
    '/api/auth/*',
    {
      schema: {
        hide: true,
      },
    },
    async (request, reply) => {
      const url = new URL(request.url, `http://${request.headers.host}`)

      const headers = new Headers()

      Object.entries(request.headers).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((item) => headers.append(key, item))
          return
        }

        if (value !== undefined) {
          headers.append(key, String(value))
        }
      })

      const req = new Request(url.toString(), {
        method: request.method,
        headers,
        ...(request.body ? { body: JSON.stringify(request.body) } : {}),
      })

      const response = await auth.handler(req)

      response.headers.forEach((value, key) => {
        reply.header(key, value)
      })

      return reply.status(response.status).send(await response.text())
    },
  )
})
