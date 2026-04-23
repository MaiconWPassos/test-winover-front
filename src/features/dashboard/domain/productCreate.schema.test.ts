import { describe, expect, it } from "vitest"

import { createProductApiBodySchema, productCreateFormSchema } from "@/features/dashboard/domain/productCreate.schema"

describe("productCreateFormSchema", () => {
	it("aceita preço com vírgula decimal", () => {
		const r = productCreateFormSchema.safeParse({
			name: "Item",
			description: "Desc",
			price: "12,50",
			active: true,
		})
		expect(r.success).toBe(true)
		if (r.success) expect(r.data.price).toBeCloseTo(12.5)
	})

	it("aceita preço com separador de milhar pt-BR", () => {
		const r = productCreateFormSchema.safeParse({
			name: "Item",
			description: "Desc",
			price: "1.234,56",
			active: false,
		})
		expect(r.success).toBe(true)
		if (r.success) expect(r.data.price).toBeCloseTo(1234.56)
	})

	it("rejeita nome vazio", () => {
		const r = productCreateFormSchema.safeParse({
			name: "   ",
			description: "Desc",
			price: "10",
			active: true,
		})
		expect(r.success).toBe(false)
	})
})

describe("createProductApiBodySchema", () => {
	it("valida corpo da API", () => {
		const r = createProductApiBodySchema.safeParse({
			name: "N",
			description: "D",
			price: 99.9,
			active: true,
		})
		expect(r.success).toBe(true)
	})
})
