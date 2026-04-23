import { afterAll, beforeEach, describe, expect, it } from "vitest"
import { PrismaClient } from "@prisma/client"

import { patchProductForCompany, ProductNotFoundError } from "@/server/products/productWrite.service"

const prisma = new PrismaClient()

describe("patchProductForCompany (integração Prisma)", () => {
	let companyId: number
	let productId: number

	beforeEach(async () => {
		await prisma.product.deleteMany()
		await prisma.company.deleteMany()
		const company = await prisma.company.create({
			data: {
				name: "Empresa teste",
				email: `vitest-${Date.now()}@test.local`,
				cnpj: `${String(Date.now()).slice(-14)}`.padStart(14, "0"),
				passwordHash: "hash",
			},
		})
		companyId = company.id
		const product = await prisma.product.create({
			data: {
				name: "Original",
				description: "Desc",
				price: 15,
				active: true,
				companyId,
			},
		})
		productId = product.id
	})

	afterAll(async () => {
		await prisma.$disconnect()
	})

	it("atualiza apenas active", async () => {
		const row = await patchProductForCompany(prisma, {
			companyId,
			productId,
			patch: { active: false },
		})
		expect(row.active).toBe(false)
		expect(row.name).toBe("Original")
	})

	it("atualiza nome, descrição, preço e active", async () => {
		const row = await patchProductForCompany(prisma, {
			companyId,
			productId,
			patch: {
				name: "Alterado",
				description: "Nova",
				price: 99.99,
				active: true,
			},
		})
		expect(row.name).toBe("Alterado")
		expect(row.description).toBe("Nova")
		expect(row.price).toBeCloseTo(99.99)
		expect(row.active).toBe(true)
	})

	it("falha para produto de outra empresa", async () => {
		const other = await prisma.company.create({
			data: {
				name: "Outra",
				email: `vitest-other-${Date.now()}@test.local`,
				cnpj: `${String(Date.now() + 1).slice(-14)}`.padStart(14, "0"),
				passwordHash: "hash",
			},
		})
		await expect(
			patchProductForCompany(prisma, {
				companyId: other.id,
				productId,
				patch: { active: false },
			}),
		).rejects.toThrow(ProductNotFoundError)
	})
})
