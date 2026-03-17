import type { FastifyInstance } from 'fastify'

export async function runAfterStart(app: FastifyInstance) {
  app.log.info('Application started successfully.')
  app.log.info(`Environment: ${app ? 'initialized' : 'unknown'}`)
  console.info(`🚀 http://localhost:${process.env.PORT}`)
}
