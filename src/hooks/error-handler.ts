import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod'

import { env } from '@/config/env'
import { AppError } from '@/shared/errors/app-error'
import { errorCodes } from '@/shared/errors/error-codes'

export function setErrorHandler(app: FastifyInstance) {
  app.setErrorHandler(
    (error: Error, request: FastifyRequest, reply: FastifyReply) => {
      if (hasZodFastifySchemaValidationErrors(error)) {
        return reply.status(422).send({
          success: false,
          message: 'Validation error.',
          code: errorCodes.validationError,
          issues: error.validation,
        })
      }

      if (error instanceof AppError) {
        return reply.status(error.statusCode).send({
          success: false,
          message: error.message,
          code: error.code,
          ...(error.details !== undefined && { details: error.details }),
        })
      }

      request.log.error({
        err: error,
        path: request.url,
        method: request.method,
      })

      return reply.status(500).send({
        success: false,
        message:
          env.NODE_ENV === 'production'
            ? 'Internal server error.'
            : (error.message ?? 'Internal server error.'),
        code: errorCodes.internalServerError,
      })
    }
  )
}