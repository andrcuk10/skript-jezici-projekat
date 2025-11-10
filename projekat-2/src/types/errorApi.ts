export type APIErrorCommon = {
  failed: true
  code: ErrorCode
  extra?: []
}

export function isApiErrorCommon(error: unknown): error is APIErrorCommon {
  return typeof error === 'object' && error !== null && 'failed' in error && 'code' in error
}

type ErrorCode =
  | 'DUPLICATE_USERNAME'
  | 'BAD_IMAGE_DATA'
  | 'LOGGED_IN'
  | 'INCORRECT_CREDENTIALS'
  | 'INVALID_DATA'
  | 'NO_SUCH_ENTITY'
  | 'NOT_YOURS'
  | 'NOT_AUTHENTICATED'
  | 'OUT_OF_STOCK'
  | 'INTERNAL_ERROR'
