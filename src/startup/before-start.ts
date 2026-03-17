import type { FastifyInstance } from 'fastify'

import { checkDatabaseConnection } from '@/startup/tasks/check-database'
import { seedRequiredData } from '@/startup/tasks/seed-required-data'

export async function runBeforeStart(app: FastifyInstance) {
  app.log.info('Running before-start tasks...')

  await checkDatabaseConnection(app)
  await seedRequiredData(app)

  app.log.info('Before-start tasks finished successfully.')
}
