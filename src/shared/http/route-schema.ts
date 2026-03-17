import { z } from 'zod'

import {
  badRequestErrorSchema,
  internalServerErrorSchema,
  notFoundErrorSchema,
  successSchema,
  unauthorizedErrorSchema,
  validationErrorSchema,
} from '@/shared/http/http-schemas'

type BuildRouteSchemaParams<T extends z.ZodTypeAny> = {
  tags: string[]
  summary: string
  successSchema: T
  successStatus?: number
  description?: string
  hide?: boolean
  extraResponses?: Record<number, z.ZodTypeAny>
}

function isZodSchema(value: unknown): value is z.ZodTypeAny {
  return value instanceof z.ZodType
}

function isValidHttpStatusCode(statusCode: number) {
  return Number.isInteger(statusCode) && statusCode >= 100 && statusCode <= 599
}

export function buildRouteSchema<T extends z.ZodTypeAny>({
  tags,
  summary,
  successSchema: routeSuccessSchema,
  successStatus = 200,
  description,
  hide = false,
  extraResponses = {},
}: BuildRouteSchemaParams<T>) {
  if (!routeSuccessSchema) {
    throw new Error('[buildRouteSchema] successSchema is required')
  }

  if (!tags || tags.length === 0) {
    throw new Error('[buildRouteSchema] tags are required')
  }

  if (tags.some((tag) => !tag || tag.trim() === '')) {
    throw new Error('[buildRouteSchema] tags must not contain empty values')
  }

  if (!summary || summary.trim() === '') {
    throw new Error('[buildRouteSchema] summary is required')
  }

  if (!isValidHttpStatusCode(successStatus)) {
    throw new Error('[buildRouteSchema] successStatus must be a valid HTTP status code')
  }

  if (
    extraResponses === null ||
    typeof extraResponses !== 'object' ||
    Array.isArray(extraResponses)
  ) {
    throw new Error('[buildRouteSchema] extraResponses must be an object')
  }

  for (const [statusCodeKey, schema] of Object.entries(extraResponses)) {
    const statusCode = Number(statusCodeKey)

    if (!isValidHttpStatusCode(statusCode)) {
      throw new Error(
        `[buildRouteSchema] extraResponses contains invalid HTTP status code: ${statusCodeKey}`
      )
    }

    if (statusCode === successStatus) {
      throw new Error(
        `[buildRouteSchema] extraResponses must not override successStatus ${successStatus}`
      )
    }

    if (!isZodSchema(schema)) {
      throw new Error(
        `[buildRouteSchema] extraResponses[${statusCode}] must be a valid Zod schema`
      )
    }
  }

  const normalizedTags = tags.map((tag) => tag.trim())
  const normalizedSummary = summary.trim()

  return {
    schema: {
      tags: normalizedTags,
      summary: normalizedSummary,
      ...(description && { description: description.trim() }),
      ...(hide && { hide: true }),
      response: {
        [successStatus]: successSchema(routeSuccessSchema),
        400: badRequestErrorSchema,
        401: unauthorizedErrorSchema,
        404: notFoundErrorSchema,
        422: validationErrorSchema,
        500: internalServerErrorSchema,
        ...extraResponses,
      },
    },
  }
}