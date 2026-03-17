import { AppError } from '@/shared/errors/app-error'
import { errorCodes } from '@/shared/errors/error-codes'

export class BadRequestError extends AppError {
  constructor(message = 'Bad request.', details?: unknown) {
    super({
      message,
      statusCode: 400,
      code: errorCodes.badRequest,
      details,
    })
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized.', details?: unknown) {
    super({
      message,
      statusCode: 401,
      code: errorCodes.unauthorized,
      details,
    })
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden.', details?: unknown) {
    super({
      message,
      statusCode: 403,
      code: errorCodes.forbidden,
      details,
    })
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found.', details?: unknown) {
    super({
      message,
      statusCode: 404,
      code: errorCodes.notFound,
      details,
    })
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflict.', details?: unknown) {
    super({
      message,
      statusCode: 409,
      code: errorCodes.conflict,
      details,
    })
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message = 'Service unavailable.', details?: unknown) {
    super({
      message,
      statusCode: 503,
      code: errorCodes.serviceUnavailable,
      details,
    })
  }
}
