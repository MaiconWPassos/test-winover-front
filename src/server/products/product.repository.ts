import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { prisma } from "@/server/prisma"

const productSelect = {
	id: true,
	name: true,
	description: true,
	price: true,
	active: true,
	createdAt: true,
} as const

function toProductRow(row: {
	id: number
	name: string
	description: string
	price: number
	active: boolean
	createdAt: Date
}): ProductRow {
	return {
		...row,
		createdAt: row.createdAt.toISOString(),
	}
}

export async function listProductsForCompany(companyId: number): Promise<ProductRow[]> {
	const rows = await prisma.product.findMany({
		where: { companyId },
		orderBy: { createdAt: "desc" },
		select: productSelect,
	})
	return rows.map(toProductRow)
}

export async function createProductForCompany(
	companyId: number,
	data: { name: string; description: string; price: number; active: boolean },
): Promise<ProductRow> {
	const row = await prisma.product.create({
		data: {
			...data,
			companyId,
		},
		select: productSelect,
	})
	return toProductRow(row)
}
