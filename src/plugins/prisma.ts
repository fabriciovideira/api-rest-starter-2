import type { FastifyInstance } from 'fastify'

import { prisma } from '@/lib/prisma'

export async function registerPrismaPlugin(app: FastifyInstance) {
  await prisma.$connect()

  app.decorate('prisma', prisma)

  app.addHook('onClose', async () => {
    await prisma.$disconnect()
  })
}