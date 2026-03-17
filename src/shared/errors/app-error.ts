import type { AppErrorCode } from '@/shared/errors/error-codes'

type AppErrorParams = {
  message: string
  statusCode: number
  code: AppErrorCode
  details?: unknown
}

export class AppError extends Error {
  public readonly statusCode: number
  public readonly code: AppErrorCode
  public readonly details?: unknown

  constructor({ message, statusCode, code, details }: AppErrorParams) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
    this.code = code
    this.details = details
  }
}