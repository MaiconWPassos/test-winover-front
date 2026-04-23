import { afterAll, beforeEach, describe, expect, it } from "vitest"
import { PrismaClient } from "@prisma/client"

import { listPublicCatalog } from "@/server/storefront/publicCatalog.service"

const prisma = new PrismaClient()

describe("listPublicCatalog (integração Prisma)", () => {
	let companyId: number

	beforeEach(async () => {
		await prisma.product.deleteMany()
		await prisma.company.deleteMany()
		const company = await prisma.company.create({
			data: {
				name: "Loja",
				email: `pub-${Date.now()}@test.local`,
				cnpj: `${String(Date.now()).slice(-14)}`.padStart(14, "0"),
				passwordHash: "x",
			},
		})
		companyId = company.id
		await prisma.product.createMany({
			data: [
				{ name: "Relógio Alpha", description: "Luxo", price: 500, active: true, companyId },
				{ name: "Vaso Beta", description: "Cerâmica", price: 120, active: true, companyId },
				{ name: "Inativo", description: "x", price: 50, active: false, companyId },
			],
		})
	})

	afterAll(async () => {
		await prisma.$disconnect()
	})

	it("lista apenas ativos e aplica busca", async () => {
		const r = await listPublicCatalog(prisma, {
			q: "Relógio",
			minPrice: 0,
			maxPrice: 1_000_000,
		})
		expect(r.total).toBe(1)
		expect(r.products[0]?.name).toContain("Relógio")
	})

	it("filtra por faixa de preço", async () => {
		const r = await listPublicCatalog(prisma, {
			q: "",
			minPrice: 100,
			maxPrice: 200,
		})
		expect(r.total).toBe(1)
		expect(r.products[0]?.name).toBe("Vaso Beta")
	})

	it("filtra por ids (só ativos entre os ids pedidos)", async () => {
		const inactive = await prisma.product.findFirst({ where: { name: "Inativo" } })
		const rel = await prisma.product.findFirst({ where: { name: "Relógio Alpha" } })
		expect(inactive?.id).toBeDefined()
		expect(rel?.id).toBeDefined()
		const r = await listPublicCatalog(prisma, {
			q: "",
			minPrice: 0,
			maxPrice: 1,
			ids: [rel!.id, inactive!.id, 99_999],
		})
		expect(r.total).toBe(1)
		expect(r.products[0]?.name).toBe("Relógio Alpha")
	})
})
