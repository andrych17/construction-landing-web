import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { SESSION_COOKIE_NAME } from '@/lib/session-cookie';
import { safeNextPath } from '@/lib/safe-next';
import { LANG_COOKIE, routeLocale } from '@/lib/locale';

// ponytail: Edge middleware can't touch Prisma/Postgres, so this only verifies
// the JWT signature to gate the route. Route handlers still re-check the DB
// (see requireAdmin in src/lib/auth.ts) before any mutation.
async function hasValidSession(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return false;
  const secret = process.env.JWT_SECRET;
  if (!secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

// Visitor country from Cloudflare (CF-IPCountry). Outside Indonesia the Indonesian addresses lead to the
// English ones (src/lib/locale.ts), unless the visitor picked a language. Crawlers are left alone: they
// find both languages through hreflang.
const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|inspectiontool|headless|googleother|externalagent|(claude|chatgpt|perplexity)-user/i;

function visitorCountry(request: NextRequest): string | null {
  const country = request.headers.get('cf-ipcountry')?.toUpperCase() ?? '';
  // ISO 3166 alpha-2, plus Cloudflare's XX (unknown) and T1 (Tor): Indonesian is only for "ID".
  if (!/^[A-Z][A-Z0-9]$/.test(country)) return null;
  if (!request.headers.get('accept')?.includes('text/html')) return null;
  if (BOT_UA.test(request.headers.get('user-agent') ?? '')) return null;
  return country;
}

function publicPage(request: NextRequest): NextResponse {
  const route = routeLocale({
    path: request.nextUrl.pathname,
    chosen: request.cookies.get(LANG_COOKIE)?.value,
    country: visitorCountry(request),
    inside: request.headers.get('sec-fetch-site') === 'same-origin',
  });
  if (!route) return NextResponse.next();

  const url = request.nextUrl.clone();
  if ('rewrite' in route) {
    url.pathname = route.rewrite;
    return NextResponse.rewrite(url);
  }
  url.pathname = route.redirect;
  const response = NextResponse.redirect(url, route.permanent ? 308 : 307);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthRoute = pathname === '/login' || pathname === '/admin' || pathname.startsWith('/admin/');
  if (!isAuthRoute) return publicPage(request);

  const loggedIn = await hasValidSession(request);
  const onLogin = pathname === '/login' || pathname === '/admin/login';

  if (onLogin) {
    if (loggedIn) {
      return NextResponse.redirect(new URL(safeNextPath(request.nextUrl.searchParams.get('next')), request.url));
    }
    if (pathname === '/login') {
      const url = new URL('/admin/login', request.url);
      request.nextUrl.searchParams.forEach((value, key) => url.searchParams.set(key, value));
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    if (!loggedIn) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Public pages (for the language) plus the auth-gated routes; skips API, Next assets and files.
  matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
