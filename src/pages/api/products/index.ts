import type { APIRoute } from "astro"

import { createProductApiBodySchema } from "@/features/dashboard/domain/productCreate.schema"
import { createProductForCompany, listProductsForCompany } from "@/server/products/product.repository"

export const prerender = false

function json(data: unknown, status: number) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" },
	})
}

export const GET: APIRoute = async ({ locals }) => {
	const session = locals.session
	if (!session) {
		return json({ ok: false, error: "Não autenticado." }, 401)
	}

	const products = await listProductsForCompany(session.companyId)
	return json({ ok: true, products }, 200)
}

export const POST: APIRoute = async ({ locals, request }) => {
	const session = locals.session
	if (!session) {
		return json({ ok: false, error: "Não autenticado." }, 401)
	}

	let body: unknown
	try {
		body = await request.json()
	} catch {
		return json({ ok: false, error: "JSON inválido." }, 400)
	}

	const parsed = createProductApiBodySchema.safeParse(body)
	if (!parsed.success) {
		const msg = parsed.error.issues[0]?.message ?? "Dados inválidos."
		return json({ ok: false, error: msg, code: "VALIDATION" }, 400)
	}

	const { name, description, price, active } = parsed.data
	const product = await createProductForCompany(session.companyId, {
		name,
		description,
		price,
		active,
	})

	return json({ ok: true, product }, 201)
}
