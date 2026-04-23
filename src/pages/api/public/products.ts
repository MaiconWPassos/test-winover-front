import type { APIRoute } from "astro"
import { ZodError } from "zod"

import { publicCatalogQuerySchema } from "@/features/storefront/domain/publicCatalogQuery.schema"
import { listPublicCatalog } from "@/server/storefront/publicCatalog.commands"

export const prerender = false

function json(data: unknown, status: number) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" },
	})
}

export const GET: APIRoute = async ({ request }) => {
	try {
		const url = new URL(request.url)
		const raw = Object.fromEntries(url.searchParams.entries())
		const params = publicCatalogQuerySchema.parse(raw)
		const { products, total } = await listPublicCatalog(params)
		return json({ ok: true, products, total }, 200)
	} catch (e) {
		if (e instanceof ZodError) {
			return json({ ok: false, error: "Parâmetros de busca inválidos." }, 400)
		}
		throw e
	}
}
