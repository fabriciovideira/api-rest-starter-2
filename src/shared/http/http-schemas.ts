import { z } from 'zod'

import { errorCodes } from '@/shared/errors/error-codes'

export const successSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.literal(true),
    message: z.string(),
    data: dataSchema,
  })

export const errorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.string(),
})

export const badRequestErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.badRequest),
})

export const unauthorizedErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.unauthorized),
})

export const forbiddenErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.forbidden),
})

export const notFoundErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.notFound),
})

export const conflictErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.conflict),
})

export const unprocessableEntityErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.unprocessableEntity),
})

export const validationErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.validationError),
  issues: z.array(z.unknown()),
})

export const internalServerErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.internalServerError),
})

export const serviceUnavailableErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  code: z.literal(errorCodes.serviceUnavailable),
})