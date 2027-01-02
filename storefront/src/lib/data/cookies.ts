import 'server-only';
import { cookies as nextCookies } from 'next/headers';
import {
  COOKIE_MAX_AGE,
  COOKIE_NAMES,
  LEGACY_COOKIE_NAMES,
  isValidCookieValue,
  type CookieKind,
} from '../cookie-names';

type CookieJar = Awaited<ReturnType<typeof nextCookies>>;

const readCookieValue = (
  cookies: CookieJar,
  kind: CookieKind
): string | undefined => {
  const current = cookies.get(COOKIE_NAMES[kind])?.value;
  if (isValidCookieValue(kind, current)) {
    return current;
  }

  const legacy = cookies.get(LEGACY_COOKIE_NAMES[kind])?.value;
  if (isValidCookieValue(kind, legacy)) {
    return legacy;
  }

  return undefined;
};

const cookieWriteOptions = (kind: Exclude<CookieKind, 'cache'>) => ({
  maxAge: COOKIE_MAX_AGE[kind],
  httpOnly: true,
  sameSite: kind === 'auth' ? ('lax' as const) : ('strict' as const),
  secure: process.env.NODE_ENV === 'production',
  path: '/',
});

const cookieDeleteOptions = (kind: Exclude<CookieKind, 'cache'>) => ({
  ...cookieWriteOptions(kind),
  maxAge: -1,
});

export const getAuthHeaders = async (): Promise<
  { authorization: string } | {}
> => {
  const cookies = await nextCookies();
  const token = readCookieValue(cookies, 'auth');

  if (!token) {
    return {};
  }

  return { authorization: `Bearer ${token}` };
};

export const getCacheTag = async (
  tag: string
): Promise<string> => {
  try {
    const cookies = await nextCookies();
    const cacheId = readCookieValue(cookies, 'cache');

    if (!cacheId) {
      return '';
    }

    return `${tag}-${cacheId}`;
  } catch (error) {
    return '';
  }
};

export const getCacheOptions = async (
  tag: string
): Promise<{ tags: string[] } | {}> => {
  if (typeof window !== 'undefined') {
    return {};
  }

  const cacheTag = await getCacheTag(tag);

  if (!cacheTag) {
    return {};
  }

  return { tags: [`${cacheTag}`] };
};

export const setAuthToken = async (token: string) => {
  const cookies = await nextCookies();
  cookies.set(COOKIE_NAMES.auth, token, cookieWriteOptions('auth'));
};

export const removeAuthToken = async () => {
  const cookies = await nextCookies();
  const options = cookieDeleteOptions('auth');
  cookies.set(COOKIE_NAMES.auth, '', options);
  cookies.set(LEGACY_COOKIE_NAMES.auth, '', options);
};

export const getCartId = async () => {
  const cookies = await nextCookies();
  return readCookieValue(cookies, 'cart');
};

export const setCartId = async (cartId: string) => {
  const cookies = await nextCookies();
  cookies.set(COOKIE_NAMES.cart, cartId, cookieWriteOptions('cart'));
};

export const removeCartId = async () => {
  const cookies = await nextCookies();
  const options = cookieDeleteOptions('cart');
  cookies.set(COOKIE_NAMES.cart, '', options);
  cookies.set(LEGACY_COOKIE_NAMES.cart, '', options);
};
