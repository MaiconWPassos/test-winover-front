import type { Prisma, PrismaClient } from "@prisma/client"

import type { PatchProductBody } from "@/features/dashboard/domain/productPatch.schema"
import type { ProductRow } from "@/features/dashboard/domain/product.types"

export class ProductNotFoundError extends Error {
	constructor() {
		super("Produto não encontrado.")
		this.name = "ProductNotFoundError"
	}
}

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

/**
 * Atualiza produto garantindo escopo da empresa (usado pela API e testável com Prisma injetado).
 */
export async function patchProductForCompany(
	db: PrismaClient,
	params: {
		companyId: number
		productId: number
		patch: PatchProductBody
	},
): Promise<ProductRow> {
	const { companyId, productId, patch } = params

	const owned = await db.product.findFirst({
		where: { id: productId, companyId },
	})
	if (!owned) {
		throw new ProductNotFoundError()
	}

	const data: Prisma.ProductUpdateInput = {}
	if (patch.name !== undefined) data.name = patch.name
	if (patch.description !== undefined) data.description = patch.description
	if (patch.price !== undefined) data.price = patch.price
	if (patch.active !== undefined) data.active = patch.active

	const updated = await db.product.update({
		where: { id: productId },
		data,
		select: productSelect,
	})

	return toProductRow(updated)
}
