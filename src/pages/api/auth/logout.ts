import type { APIRoute } from "astro"

import { buildSessionClearCookie } from "@/server/session/sessionCookie"

export const prerender = false

/** Navegação completa: o browser aplica `Set-Cookie` antes de seguir para `/auth` (mais fiável que `fetch` + redirect). */
export const GET: APIRoute = async () => {
	const headers = new Headers()
	headers.set("Location", "/auth")
	headers.append("Set-Cookie", buildSessionClearCookie())
	return new Response(null, { status: 302, headers })
}

export const POST: APIRoute = async () => {
	const headers = new Headers({ "Content-Type": "application/json" })
	headers.append("Set-Cookie", buildSessionClearCookie())
	return new Response(JSON.stringify({ ok: true }), { status: 200, headers })
}
