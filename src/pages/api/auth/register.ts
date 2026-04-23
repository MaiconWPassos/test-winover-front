import type { APIRoute } from "astro"

import { registerCompanySchema } from "@/features/auth/infrastructure/authSchemas"
import { createCompany, findFirstCompanyConflictingRegister } from "@/server/company/company.repository"
import { hashPassword } from "@/server/password/passwordService"
import { buildSessionSetCookie } from "@/server/session/sessionCookie"
import { createSessionToken } from "@/server/session/sessionToken"

export const prerender = false

function json(data: unknown, status: number, setCookie?: string) {
	const headers = new Headers({ "Content-Type": "application/json" })
	if (setCookie) headers.append("Set-Cookie", setCookie)
	return new Response(JSON.stringify(data), { status, headers })
}

export const POST: APIRoute = async ({ request }) => {
	let body: unknown
	try {
		body = await request.json()
	} catch {
		return json({ ok: false, error: "JSON inválido." }, 400)
	}

	const parsed = registerCompanySchema.safeParse(body)
	if (!parsed.success) {
		const msg = parsed.error.issues[0]?.message ?? "Dados inválidos."
		return json({ ok: false, error: msg, code: "VALIDATION" }, 400)
	}

	const { name, email, cnpj: cnpjDigits, password } = parsed.data

	const existing = await findFirstCompanyConflictingRegister(email, cnpjDigits)
	if (existing) {
		if (existing.email === email) {
			return json({ ok: false, error: "E-mail já cadastrado.", code: "EMAIL_EXISTS" }, 409)
		}
		return json({ ok: false, error: "CNPJ já cadastrado.", code: "CNPJ_EXISTS" }, 409)
	}

	const passwordHash = await hashPassword(password)
	const company = await createCompany({
		name,
		email,
		cnpj: cnpjDigits,
		passwordHash,
	})

	/** Mesmo fluxo do login: cookie de sessão para acessar `/dashboard` e APIs futuras. */
	const token = createSessionToken(company.id, company.email)
	if (!token) {
		return json(
			{
				ok: false,
				error: "Sessão indisponível. Defina AUTH_SECRET (mín. 32 caracteres).",
				code: "SERVER_CONFIG",
			},
			500,
		)
	}

	return json(
		{
			ok: true,
			company: {
				id: company.id,
				name: company.name,
				email: company.email,
				cnpj: company.cnpj,
			},
		},
		201,
		buildSessionSetCookie(token),
	)
}
