import type { APIRoute } from "astro"

import { patchProductBodySchema } from "@/features/dashboard/domain/productPatch.schema"
import { patchProductForCompany, ProductNotFoundError } from "@/server/products/productWrite.commands"

export const prerender = false

function json(data: unknown, status: number) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" },
	})
}

export const PATCH: APIRoute = async ({ locals, params, request }) => {
	const session = locals.session
	if (!session) {
		return json({ ok: false, error: "Não autenticado." }, 401)
	}

	const id = Number(params.id)
	if (!Number.isInteger(id) || id < 1) {
		return json({ ok: false, error: "ID inválido." }, 400)
	}

	let body: unknown
	try {
		body = await request.json()
	} catch {
		return json({ ok: false, error: "JSON inválido." }, 400)
	}

	const parsed = patchProductBodySchema.safeParse(body)
	if (!parsed.success) {
		const msg = parsed.error.issues[0]?.message ?? "Payload inválido."
		return json({ ok: false, error: msg, code: "VALIDATION" }, 400)
	}

	try {
		const product = await patchProductForCompany({
			companyId: session.companyId,
			productId: id,
			patch: parsed.data,
		})
		return json({ ok: true, product }, 200)
	} catch (e) {
		if (e instanceof ProductNotFoundError) {
			return json({ ok: false, error: e.message }, 404)
		}
		throw e
	}
}
