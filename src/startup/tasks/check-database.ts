import type { FastifyInstance } from 'fastify'

export async function checkDatabaseConnection(app: FastifyInstance) {
  app.log.info('Checking database connection...')

  await app.prisma.$queryRaw`SELECT 1`

  app.log.info('Database connection OK.')
}