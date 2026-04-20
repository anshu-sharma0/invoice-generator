export const DEFAULT_LOGIN_REDIRECT = "/dashboard";

export const AUTH_ROUTES = ["/sign-in", "/sign-up"];
export const PROTECTED_ROUTE_PREFIXES = ["/dashboard", "/invoices", "/clients"];

export function isProtectedRoute(pathname: string) {
  return PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.includes(pathname);
}
