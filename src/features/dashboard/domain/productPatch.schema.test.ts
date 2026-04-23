import { describe, expect, it } from "vitest"

import { patchProductBodySchema } from "@/features/dashboard/domain/productPatch.schema"

describe("patchProductBodySchema", () => {
	it("aceita apenas active (switch)", () => {
		const r = patchProductBodySchema.safeParse({ active: false })
		expect(r.success).toBe(true)
	})

	it("aceita atualização completa", () => {
		const r = patchProductBodySchema.safeParse({
			name: "Novo",
			description: "Nova desc",
			price: 10.5,
			active: true,
		})
		expect(r.success).toBe(true)
	})

	it("rejeita payload vazio", () => {
		const r = patchProductBodySchema.safeParse({})
		expect(r.success).toBe(false)
	})

	it("rejeita chaves desconhecidas (strict)", () => {
		const r = patchProductBodySchema.safeParse({ active: true, extra: 1 })
		expect(r.success).toBe(false)
	})
})
