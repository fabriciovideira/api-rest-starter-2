export type SuccessResponse<T> = {
  success: true
  message: string
  data: T
}

export type PaginationMeta = {
  page: number
  perPage: number
  total: number
  totalPages: number
}

export type PaginatedResponse<T> = {
  success: true
  message: string
  data: T[]
  meta: PaginationMeta
}

export function successResponse<T>(
  data: T,
  message = 'Operation completed successfully.'
): SuccessResponse<T> {
  return {
    success: true,
    message,
    data,
  }
}

export function paginatedResponse<T>(
  data: T[],
  meta: PaginationMeta,
  message = 'Operation completed successfully.'
): PaginatedResponse<T> {
  return {
    success: true,
    message,
    data,
    meta,
  }
}