export const COOKIE_NAMES = {
  auth: "_bidroom_jwt",
  cart: "_bidroom_cart_id",
  cache: "_bidroom_cache_id",
} as const

export const LEGACY_COOKIE_NAMES = {
  auth: "_medusa_jwt",
  cart: "_medusa_cart_id",
  cache: "_medusa_cache_id",
} as const

export type CookieKind = keyof typeof COOKIE_NAMES

export const COOKIE_MAX_AGE = {
  auth: 60 * 60 * 24 * 7,
  cart: 60 * 60 * 24 * 7,
  cache: 60 * 60 * 24,
} as const

export const COOKIE_VALUE_PATTERN = /^[A-Za-z0-9._~+/=-]{1,4096}$/

export function isValidCookieValue(
  kind: CookieKind,
  value: string | undefined
): value is string {
  if (!value || value.length > 4096) {
    return false
  }

  return COOKIE_VALUE_PATTERN.test(value)
}
