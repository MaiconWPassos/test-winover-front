import { describe, expect, it } from "vitest"

import {
	addOrIncrementLine,
	mergeCatalogIntoLines,
	removeLine,
	setLineQuantity,
	subtotal,
	totalItemCount,
} from "@/features/cart/domain/cart.rules"
import type { StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"

const p = (over: Partial<StorefrontProductDto> = {}): StorefrontProductDto => ({
	id: 1,
	name: "A",
	description: "d",
	price: 10,
	createdAt: "2026-01-01T00:00:00.000Z",
	...over,
})

describe("cart.rules", () => {
	it("addOrIncrementLine adiciona e incrementa", () => {
		let lines = addOrIncrementLine([], p())
		expect(lines).toHaveLength(1)
		expect(lines[0]?.quantity).toBe(1)
		lines = addOrIncrementLine(lines, p({ price: 99 }))
		expect(lines).toHaveLength(1)
		expect(lines[0]?.quantity).toBe(2)
		expect(lines[0]?.unitPrice).toBe(99)
	})

	it("setLineQuantity e removeLine", () => {
		let lines = addOrIncrementLine([], p({ id: 1 }))
		lines = addOrIncrementLine(lines, p({ id: 2, name: "B" }))
		lines = setLineQuantity(lines, 1, 3)
		expect(lines.find((l) => l.productId === 1)?.quantity).toBe(3)
		lines = setLineQuantity(lines, 1, 0)
		expect(lines.find((l) => l.productId === 1)).toBeUndefined()
		lines = removeLine(lines, 2)
		expect(lines).toHaveLength(0)
	})

	it("mergeCatalogIntoLines atualiza preço", () => {
		const lines = addOrIncrementLine([], p({ id: 5, price: 10 }))
		const next = mergeCatalogIntoLines(lines, [p({ id: 5, price: 25, name: "Novo" })])
		expect(next[0]?.unitPrice).toBe(25)
		expect(next[0]?.name).toBe("Novo")
	})

	it("totalItemCount e subtotal", () => {
		let lines = addOrIncrementLine([], p({ id: 1, price: 10 }))
		lines = addOrIncrementLine(lines, p({ id: 1, price: 10 }))
		lines = addOrIncrementLine(lines, p({ id: 2, price: 5 }))
		expect(totalItemCount(lines)).toBe(3)
		expect(subtotal(lines)).toBe(10 * 2 + 5)
	})
})
