import { describe, expect, it, vi } from "vitest"

import { patchProductForCompany, ProductNotFoundError } from "@/server/products/productWrite.service"

describe("patchProductForCompany (mock Prisma)", () => {
	it("lança ProductNotFoundError quando o produto não pertence à empresa", async () => {
		const prisma = {
			product: {
				findFirst: vi.fn().mockResolvedValue(null),
				update: vi.fn(),
			},
		} as unknown as import("@prisma/client").PrismaClient

		await expect(
			patchProductForCompany(prisma, {
				companyId: 1,
				productId: 99,
				patch: { active: true },
			}),
		).rejects.toThrow(ProductNotFoundError)
		expect(prisma.product.update).not.toHaveBeenCalled()
	})

	it("atualiza e retorna o produto", async () => {
		const createdAt = new Date("2026-01-01T00:00:00.000Z")
		const prisma = {
			product: {
				findFirst: vi.fn().mockResolvedValue({ id: 1, companyId: 1 }),
				update: vi.fn().mockResolvedValue({
					id: 1,
					name: "X",
					description: "Y",
					price: 20,
					active: false,
					createdAt,
				}),
			},
		} as unknown as import("@prisma/client").PrismaClient

		const row = await patchProductForCompany(prisma, {
			companyId: 1,
			productId: 1,
			patch: { name: "X", description: "Y", price: 20, active: false },
		})

		expect(row.id).toBe(1)
		expect(row.active).toBe(false)
		expect(row.createdAt).toBe(createdAt.toISOString())
		expect(prisma.product.update).toHaveBeenCalledOnce()
	})
})
