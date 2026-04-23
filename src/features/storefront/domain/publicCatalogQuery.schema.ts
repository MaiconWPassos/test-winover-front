import { z } from "zod"

const MAX_IDS = 100

function parseIdsParam(raw: string | undefined): number[] | undefined {
	if (raw === undefined || raw.trim() === "") return undefined
	const nums = raw
		.split(",")
		.map((s) => Number.parseInt(s.trim(), 10))
		.filter((n) => Number.isInteger(n) && n > 0)
	const unique = [...new Set(nums)]
	if (unique.length === 0) return undefined
	return unique.slice(0, MAX_IDS)
}

/** Parâmetros de URL da API pública (coerção a partir de query string). */
export const publicCatalogQuerySchema = z
	.object({
		q: z.string().trim().max(160).optional().default(""),
		minPrice: z.coerce.number().finite().min(0).optional().default(0),
		maxPrice: z.coerce.number().finite().positive().optional().default(1_000_000),
		/** Lista `1,2,3` — quando presente, retorna só esses produtos ativos (ex.: atualizar carrinho). */
		ids: z
			.string()
			.optional()
			.transform((s) => parseIdsParam(s)),
	})
	.refine((v) => v.minPrice <= v.maxPrice, {
		message: "Faixa de preço inválida.",
		path: ["minPrice"],
	})

export type PublicCatalogQueryInput = z.infer<typeof publicCatalogQuerySchema>
