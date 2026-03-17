import type { FastifyInstance } from 'fastify'

export async function registerAuthPlugin(app: FastifyInstance) {
  app.decorate('auth', {
    // alguma config global
  })
}
