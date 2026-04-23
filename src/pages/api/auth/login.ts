import type { APIRoute } from "astro"

import { loginCompanySchema } from "@/features/auth/infrastructure/authSchemas"
import { findCompanyByEmail } from "@/server/company/company.repository"
import { verifyPassword } from "@/server/password/passwordService"
import { buildSessionSetCookie } from "@/server/session/sessionCookie"
import { createSessionToken } from "@/server/session/sessionToken"

export const prerender = false

type LoginFailureCode = "VALIDATION" | "AUTH_FAILED" | "SERVER_CONFIG"

type LoginResult =
	| {
			ok: true
			setCookie: string
			company: { id: number; name: string; email: string; cnpj: string }
	  }
	| { ok: false; code: LoginFailureCode; error: string }

async function authenticateLogin(raw: unknown): Promise<LoginResult> {
	const parsed = loginCompanySchema.safeParse(raw)
	if (!parsed.success) {
		return {
			ok: false,
			code: "VALIDATION",
			error: parsed.error.issues[0]?.message ?? "Dados inválidos.",
		}
	}

	const { email, password } = parsed.data
	const company = await findCompanyByEmail(email)
	if (!company) {
		return { ok: false, code: "AUTH_FAILED", error: "Credenciais inválidas." }
	}

	const valid = await verifyPassword(password, company.passwordHash)
	if (!valid) {
		return { ok: false, code: "AUTH_FAILED", error: "Credenciais inválidas." }
	}

	const token = createSessionToken(company.id, company.email)
	if (!token) {
		return {
			ok: false,
			code: "SERVER_CONFIG",
			error: "Sessão indisponível. Defina AUTH_SECRET (mín. 32 caracteres).",
		}
	}

	return {
		ok: true,
		setCookie: buildSessionSetCookie(token),
		company: {
			id: company.id,
			name: company.name,
			email: company.email,
			cnpj: company.cnpj,
		},
	}
}

function json(data: unknown, status: number, setCookie?: string) {
	const headers = new Headers({ "Content-Type": "application/json" })
	if (setCookie) headers.append("Set-Cookie", setCookie)
	return new Response(JSON.stringify(data), { status, headers })
}

function redirect(location: string, setCookie?: string) {
	const headers = new Headers({ Location: location })
	if (setCookie) headers.append("Set-Cookie", setCookie)
	return new Response(null, { status: 302, headers })
}

function statusForFailure(code: LoginFailureCode): number {
	if (code === "AUTH_FAILED") return 401
	if (code === "SERVER_CONFIG") return 500
	return 400
}

function authFailureQueryParam(code: LoginFailureCode): string {
	if (code === "SERVER_CONFIG") return "e=c"
	if (code === "VALIDATION") return "e=v"
	return "e=1"
}

export const POST: APIRoute = async ({ request }) => {
	const contentType = request.headers.get("content-type") ?? ""

	if (contentType.includes("application/x-www-form-urlencoded")) {
		let text: string
		try {
			text = await request.text()
		} catch {
			return redirect("/auth?e=1")
		}
		const params = new URLSearchParams(text)
		const result = await authenticateLogin({
			email: params.get("email") ?? "",
			password: params.get("password") ?? "",
		})
		if (result.ok) {
			return redirect("/dashboard", result.setCookie)
		}
		return redirect(`/auth?${authFailureQueryParam(result.code)}`)
	}

	let body: unknown
	try {
		body = await request.json()
	} catch {
		return json({ ok: false, error: "JSON inválido." }, 400)
	}

	const result = await authenticateLogin(body)
	if (!result.ok) {
		return json(
			{ ok: false, error: result.error, code: result.code },
			statusForFailure(result.code),
		)
	}

	return json(
		{
			ok: true,
			company: result.company,
		},
		200,
		result.setCookie,
	)
}
