import { describe, expect, it } from "vitest"

import { serializePublicCatalogParams } from "@/features/storefront/infrastructure/publicCatalogRepository"

describe("serializePublicCatalogParams", () => {
	it("omite q vazia e minPrice zero", () => {
		const s = serializePublicCatalogParams({
			q: "   ",
			minPrice: 0,
			maxPrice: 5000,
		})
		expect(s).toContain("maxPrice=5000")
		expect(s).not.toContain("q=")
		expect(s).not.toContain("minPrice")
	})

	it("inclui busca quando há texto", () => {
		const s = serializePublicCatalogParams({
			q: "x",
			minPrice: 50,
			maxPrice: 9000,
		})
		expect(s).toContain("q=x")
		expect(s).toContain("minPrice=50")
	})
})
