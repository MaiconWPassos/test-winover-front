import { useQuery } from "@tanstack/react-query"

import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { listCompanyProducts } from "@/features/dashboard/infrastructure/productRepository"

const PRODUCTS_QUERY_KEY = ["products"] as const

export function getProductsQueryKey() {
	return PRODUCTS_QUERY_KEY
}

export function useProductsQuery() {
	return useQuery({
		queryKey: PRODUCTS_QUERY_KEY,
		staleTime: 30_000,
		queryFn: (): Promise<ProductRow[]> => listCompanyProducts(),
	})
}
