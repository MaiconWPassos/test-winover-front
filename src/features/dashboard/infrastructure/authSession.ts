/**
 * Navegação para esta URL apaga o cookie de sessão e redireciona para `/auth` (GET em `api/auth/logout`).
 * Preferir `<a href={LOGOUT_NAVIGATION_HREF}>` no UI em vez de `fetch` + `location`.
 */
export const LOGOUT_NAVIGATION_HREF = "/api/auth/logout" as const
