import { SESSION_COOKIE_NAME, sessionCookieMaxAgeSec } from "@/server/session/sessionToken"

function isProduction(): boolean {
	return import.meta.env.PROD
}

/** Valor do header `Set-Cookie` (um cookie). */
export function buildSessionSetCookie(token: string): string {
	const maxAge = sessionCookieMaxAgeSec()
	const secure = isProduction() ? "; Secure" : ""
	return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAge}${secure}`
}

/** Remove o cookie de sessão (atributos alinhados ao `buildSessionSetCookie` + Expires para compatibilidade). */
export function buildSessionClearCookie(): string {
	const secure = isProduction() ? "; Secure" : ""
	return `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${secure}`
}
