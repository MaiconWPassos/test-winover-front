import { createHmac, timingSafeEqual } from "node:crypto"

export const SESSION_COOKIE_NAME = "winover_session"

const DEFAULT_MAX_AGE_SEC = 60 * 60 * 24 * 7 // 7 dias

type SessionPayload = {
	sub: number
	email: string
	exp: number
}

function getAuthSecret(): string {
	const raw =
		(typeof process !== "undefined" && process.env.AUTH_SECRET) ||
		(import.meta.env.AUTH_SECRET as string | undefined)
	if (raw && raw.length >= 32) return raw
	if (import.meta.env.DEV) {
		return "winover-local-dev-AUTH_SECRET-min-32-chars!!"
	}
	/** Em produção sem segredo, tokens não podem ser emitidos nem verificados de forma segura. */
	return ""
}

function signPayload(payloadB64: string, secret: string): string {
	return createHmac("sha256", secret).update(payloadB64).digest("hex")
}

export function createSessionToken(
	companyId: number,
	email: string,
	maxAgeSec: number = DEFAULT_MAX_AGE_SEC,
): string | null {
	const secret = getAuthSecret()
	if (!secret) return null

	const exp = Math.floor(Date.now() / 1000) + maxAgeSec
	const payload: SessionPayload = { sub: companyId, email, exp }
	const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")
	const sig = signPayload(payloadB64, secret)
	return `${payloadB64}.${sig}`
}

export function verifySessionToken(token: string): SessionPayload | null {
	const secret = getAuthSecret()
	if (!secret) return null

	const dot = token.indexOf(".")
	if (dot <= 0) return null
	const payloadB64 = token.slice(0, dot)
	const sig = token.slice(dot + 1)
	if (!payloadB64 || !sig || sig.length !== 64) return null

	const expected = signPayload(payloadB64, secret)
	try {
		if (
			!timingSafeEqual(Buffer.from(sig, "utf8"), Buffer.from(expected, "utf8"))
		) {
			return null
		}
	} catch {
		return null
	}

	let payload: SessionPayload
	try {
		payload = JSON.parse(
			Buffer.from(payloadB64, "base64url").toString("utf8"),
		) as SessionPayload
	} catch {
		return null
	}

	if (
		typeof payload.sub !== "number" ||
		typeof payload.email !== "string" ||
		typeof payload.exp !== "number"
	) {
		return null
	}

	if (payload.exp < Math.floor(Date.now() / 1000)) return null

	return payload
}

export function parseSessionTokenFromCookieHeader(
	cookieHeader: string | null,
): string | null {
	if (!cookieHeader) return null
	const parts = cookieHeader.split(";")
	for (const part of parts) {
		const [name, ...rest] = part.trim().split("=")
		if (name === SESSION_COOKIE_NAME && rest.length > 0) {
			return decodeURIComponent(rest.join("="))
		}
	}
	return null
}

export function getSessionFromRequest(request: Request): {
	companyId: number
	email: string
} | null {
	const raw = parseSessionTokenFromCookieHeader(request.headers.get("cookie"))
	if (!raw) return null
	const payload = verifySessionToken(raw)
	if (!payload) return null
	return { companyId: payload.sub, email: payload.email }
}

export function sessionCookieMaxAgeSec(): number {
	return DEFAULT_MAX_AGE_SEC
}
