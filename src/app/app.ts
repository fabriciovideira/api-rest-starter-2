import Fastify from 'fastify'
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'

import { env } from '@/config/env'
import { setErrorHandler } from '@/hooks/error-handler'
import { setNotFoundHandler } from '@/hooks/not-found'
import { registerAuthPlugin } from '@/plugins/auth'
import { registerAutoloadPlugin } from '@/plugins/autoload'
import { registerCorsPlugin } from '@/plugins/cors'
import { registerPrismaPlugin } from '@/plugins/prisma'
import { registerSensiblePlugin } from '@/plugins/sensible'
import { registerSwaggerPlugin } from '@/plugins/swagger'

export async function buildApp() {
  const app = Fastify({
    logger: env.NODE_ENV === 'development',
  }).withTypeProvider<ZodTypeProvider>()

  app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)

  await registerSensiblePlugin(app)
  await registerCorsPlugin(app)
  await registerSwaggerPlugin(app)
  await registerPrismaPlugin(app)
  await registerAuthPlugin(app)

  setNotFoundHandler(app)
  setErrorHandler(app)

  await registerAutoloadPlugin(app)

  app.get('/', async (_request, reply) => {
    return reply.redirect('/docs')
  })

  app.get('/home', async (_request, reply) => {
    return {
      name: 'API Rest Starter 2',
      status: 'running',
      docs: '/docs',
    }
  })

  return app
}
