import fastifySwagger from '@fastify/swagger'
import fastifyApiReference from '@scalar/fastify-api-reference'
import type { FastifyInstance } from 'fastify'
import {
  jsonSchemaTransform,
  jsonSchemaTransformObject,
} from 'fastify-type-provider-zod'

import { env } from '@/config/env'
import { routes } from '@/shared/http/routes'

export async function registerSwaggerPlugin(app: FastifyInstance) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: env.API_NAME,
        description: 'Documentação da API',
        version: '1.0.0',
      },
      servers: [
        {
          url: env.APP_URL,
          description: 'Ambiente atual',
        },
      ],
    },
    transform: jsonSchemaTransform,
    transformObject: jsonSchemaTransformObject,
  })

  app.get(
    routes.docsJson,
    {
      schema: {
        hide: true,
      },
    },
    async () => {
      return app.swagger()
    }
  )

  await app.register(fastifyApiReference, {
    routePrefix: routes.docs,
    configuration: {
      title: env.API_NAME,
      sources: [
        {
          title: `${env.API_NAME} - Core API`,
          slug: 'core-api',
          url: routes.docsJson,
          default: true,
        },
        {
          title: `${env.API_NAME} - Auth API`,
          slug: 'auth-api',
          url: '/api/auth/openapi.json',
        },
      ],
    },
  })
}