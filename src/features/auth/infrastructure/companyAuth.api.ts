import type {
	AuthSuccessResponse,
	LoginCompanyPayload,
	RegisterCompanyPayload,
} from "@/features/auth/domain/auth.dto"

/**
 * Login/cadastro sempre na mesma origem do browser (`fetch` relativo).
 * Evita `PUBLIC_API_BASE_URL` apontar para outro host (cookie de sessão não seria gravado aqui)
 * e garante corpo JSON em POST (nunca query string com credenciais).
 */
async function postAuthJson(path: string, body: unknown): Promise<AuthSuccessResponse> {
	const res = await fetch(path, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		credentials: "same-origin",
		body: JSON.stringify(body),
	})

	let data: unknown
	try {
		data = await res.json()
	} catch {
		throw new Error("Resposta inválida do servidor.")
	}

	const obj = data as { ok?: boolean; error?: string; company?: AuthSuccessResponse["company"] }
	if (!res.ok || obj.ok !== true || !obj.company) {
		const msg = typeof obj.error === "string" ? obj.error : "Não foi possível concluir a operação."
		throw new Error(msg)
	}

	return { ok: true, company: obj.company }
}

export const companyAuthApi = {
	register(payload: RegisterCompanyPayload): Promise<AuthSuccessResponse> {
		return postAuthJson("/api/auth/register", payload)
	},

	login(payload: LoginCompanyPayload): Promise<AuthSuccessResponse> {
		return postAuthJson("/api/auth/login", payload)
	},
}
