export const errorCodes = {
  badRequest: 'BAD_REQUEST',
  unauthorized: 'UNAUTHORIZED',
  forbidden: 'FORBIDDEN',
  notFound: 'NOT_FOUND',
  conflict: 'CONFLICT',
  unprocessableEntity: 'UNPROCESSABLE_ENTITY',
  internalServerError: 'INTERNAL_SERVER_ERROR',
  validationError: 'VALIDATION_ERROR',
  serviceUnavailable: 'SERVICE_UNAVAILABLE',
} as const

export type AppErrorCode = (typeof errorCodes)[keyof typeof errorCodes]