import cors from '@fastify/cors'
import type { FastifyInstance } from 'fastify'

import { env } from '@/config/env'

export async function registerCorsPlugin(app: FastifyInstance) {
  await app.register(cors, {
    origin: env.NODE_ENV === 'production'
  ? ['https://seu-dominio.com']
  : true,
    credentials: true,
  })
}