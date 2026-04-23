import type { Prisma, PrismaClient } from "@prisma/client"

import type { PublicCatalogQueryInput } from "@/features/storefront/domain/publicCatalogQuery.schema"
import type { PublicCatalogResponse, StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"

const storefrontSelect = {
	id: true,
	name: true,
	description: true,
	price: true,
	createdAt: true,
} as const

/** Monta o `where` da listagem pública (regra de negócio isolada para testes). */
export function buildPublicCatalogWhere(input: PublicCatalogQueryInput): Prisma.ProductWhereInput {
	if (input.ids && input.ids.length > 0) {
		return {
			active: true,
			id: { in: input.ids },
		}
	}
	return {
		active: true,
		price: { gte: input.minPrice, lte: input.maxPrice },
		...(input.q
			? {
					OR: [{ name: { contains: input.q } }, { description: { contains: input.q } }],
				}
			: {}),
	}
}

function mapRow(row: {
	id: number
	name: string
	description: string
	price: number
	createdAt: Date
}): StorefrontProductDto {
	return {
		id: row.id,
		name: row.name,
		description: row.description,
		price: row.price,
		createdAt: row.createdAt.toISOString(),
	}
}

/** Lista produtos públicos e total filtrado. */
export async function listPublicCatalog(db: PrismaClient, input: PublicCatalogQueryInput): Promise<PublicCatalogResponse> {
	const where = buildPublicCatalogWhere(input)
	const [products, total] = await Promise.all([
		db.product.findMany({
			where,
			orderBy: { createdAt: "desc" },
			select: storefrontSelect,
		}),
		db.product.count({ where }),
	])
	return {
		products: products.map(mapRow),
		total,
	}
}
