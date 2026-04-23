export type PublicCatalogFilters = {
	/** Busca textual (nome ou descrição). */
	q: string
	minPrice: number
	maxPrice: number
}

export type StorefrontProductDto = {
	id: number
	name: string
	description: string
	price: number
	createdAt: string
}

export type PublicCatalogResponse = {
	products: StorefrontProductDto[]
	total: number
}
