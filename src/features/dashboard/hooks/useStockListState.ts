import * as React from "react"

import type { ProductRow } from "@/features/dashboard/domain/product.types"

function filterProductsBySearch(products: ProductRow[], search: string): ProductRow[] {
	const q = search.trim().toLowerCase()
	if (!q) return products
	return products.filter(
		(p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
	)
}

export type StockListSlice = {
	filtered: ProductRow[]
	slice: ProductRow[]
	total: number
	pageCount: number
	safePage: number
	rangeFrom: number
	rangeTo: number
}

/**
 * Estado de busca + paginação client-side sobre uma lista já carregada (SRP).
 */
export function useStockListState(products: ProductRow[], pageSize: number) {
	const [search, setSearch] = React.useState("")
	const [page, setPage] = React.useState(1)

	const filtered = React.useMemo(
		() => filterProductsBySearch(products, search),
		[products, search],
	)

	const total = filtered.length
	const pageCount = Math.max(1, Math.ceil(total / pageSize))
	const safePage = Math.min(page, pageCount)
	const start = (safePage - 1) * pageSize
	const slice = filtered.slice(start, start + pageSize)

	React.useEffect(() => {
		setPage(1)
	}, [search])

	React.useEffect(() => {
		if (page > pageCount) setPage(pageCount)
	}, [page, pageCount])

	const rangeFrom = total === 0 ? 0 : start + 1
	const rangeTo = total === 0 ? 0 : Math.min(start + pageSize, total)

	const sliceState = React.useMemo(
		(): StockListSlice => ({
			filtered,
			slice,
			total,
			pageCount,
			safePage,
			rangeFrom,
			rangeTo,
		}),
		[filtered, slice, total, pageCount, safePage, rangeFrom, rangeTo],
	)

	return {
		search,
		setSearch,
		page,
		setPage,
		...sliceState,
	}
}
