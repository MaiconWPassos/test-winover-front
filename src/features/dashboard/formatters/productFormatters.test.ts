import { describe, expect, it } from "vitest"

import { formatDisplaySku, formatPriceInputFromNumber, formatProductPrice } from "@/features/dashboard/formatters/productFormatters"

describe("formatProductPrice", () => {
	it("formata em BRL", () => {
		const out = formatProductPrice(1234.5)
		expect(out).toContain("R$")
		expect(out).toMatch(/234/)
	})
})

describe("formatDisplaySku", () => {
	it("preenche zeros", () => {
		expect(formatDisplaySku(7)).toBe("PRD-0007")
	})
})

describe("formatPriceInputFromNumber", () => {
	it("usa vírgula decimal", () => {
		expect(formatPriceInputFromNumber(10.5)).toBe("10,50")
	})
})
