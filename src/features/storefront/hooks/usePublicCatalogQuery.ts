import { useQuery } from "@tanstack/react-query"

import type { PublicCatalogFilters } from "@/features/storefront/domain/publicCatalog.types"
import { fetchPublicCatalog } from "@/features/storefront/infrastructure/publicCatalogRepository"

export function getPublicCatalogQueryKey(filters: PublicCatalogFilters) {
	return ["public-catalog", filters] as const
}

export function usePublicCatalogQuery(filters: PublicCatalogFilters) {
	return useQuery({
		queryKey: getPublicCatalogQueryKey(filters),
		queryFn: () => fetchPublicCatalog(filters),
		staleTime: 30_000,
	})
}
