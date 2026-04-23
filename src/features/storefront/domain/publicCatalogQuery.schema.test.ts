import { describe, expect, it } from "vitest"

import { publicCatalogQuerySchema } from "@/features/storefront/domain/publicCatalogQuery.schema"

describe("publicCatalogQuerySchema", () => {
	it("aplica padrões e coerção numérica", () => {
		const r = publicCatalogQuerySchema.parse({})
		expect(r.q).toBe("")
		expect(r.minPrice).toBe(0)
		expect(r.maxPrice).toBe(1_000_000)
	})

	it("rejeita minPrice maior que maxPrice", () => {
		expect(() => publicCatalogQuerySchema.parse({ minPrice: 500, maxPrice: 100 })).toThrow()
	})

	it("parseia ids separados por vírgula", () => {
		const r = publicCatalogQuerySchema.parse({ ids: "3,1,3" })
		expect(r.ids).toEqual([3, 1])
	})

	it("ids ausente fica undefined", () => {
		const r = publicCatalogQuerySchema.parse({})
		expect(r.ids).toBeUndefined()
	})
})
