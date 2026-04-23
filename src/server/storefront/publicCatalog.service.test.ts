import { describe, expect, it } from "vitest"

import { buildPublicCatalogWhere } from "@/server/storefront/publicCatalog.service"

describe("buildPublicCatalogWhere", () => {
	it("filtra por texto e preço", () => {
		const where = buildPublicCatalogWhere({
			q: "milho",
			minPrice: 10,
			maxPrice: 500,
		})
		expect(where.active).toBe(true)
		expect(where.price).toEqual({ gte: 10, lte: 500 })
		expect(where.OR).toHaveLength(2)
	})

	it("omite OR quando busca vazia", () => {
		const where = buildPublicCatalogWhere({
			q: "",
			minPrice: 0,
			maxPrice: 1_000_000,
		})
		expect(where.OR).toBeUndefined()
	})

	it("com ids filtra só por produto ativo e id", () => {
		const where = buildPublicCatalogWhere({
			q: "",
			minPrice: 0,
			maxPrice: 1_000_000,
			ids: [7, 8],
		})
		expect(where).toEqual({
			active: true,
			id: { in: [7, 8] },
		})
	})
})
