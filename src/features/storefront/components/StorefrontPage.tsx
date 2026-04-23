"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import * as React from "react"

import { StorefrontHeader } from "@/features/storefront/components/StorefrontHeader"
import { StorefrontProductGrid } from "@/features/storefront/components/StorefrontProductGrid"
import { StorefrontSidebar } from "@/features/storefront/components/StorefrontSidebar"
import {
	STOREFRONT_PRICE_SLIDER_MAX,
	STOREFRONT_PRICE_SLIDER_MIN,
} from "@/features/storefront/domain/publicCatalog.constants"
import type { PublicCatalogFilters } from "@/features/storefront/domain/publicCatalog.types"
import { useDebouncedValue } from "@/features/storefront/hooks/useDebouncedValue"
import { usePublicCatalogQuery } from "@/features/storefront/hooks/usePublicCatalogQuery"

function createStorefrontQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: { retry: false },
		},
	})
}

function StorefrontCatalog() {
	const [searchDraft, setSearchDraft] = React.useState("")
	const debouncedSearch = useDebouncedValue(searchDraft, 500)

	const [priceMin, setPriceMin] = React.useState(STOREFRONT_PRICE_SLIDER_MIN)
	const [priceMax, setPriceMax] = React.useState(STOREFRONT_PRICE_SLIDER_MAX)
	const priceTuple = React.useMemo(() => [priceMin, priceMax] as const, [priceMin, priceMax])
	const debouncedPrice = useDebouncedValue(priceTuple, 400)

	const filters: PublicCatalogFilters = React.useMemo(
		() => ({
			q: debouncedSearch,
			minPrice: debouncedPrice[0],
			maxPrice: debouncedPrice[1],
		}),
		[debouncedSearch, debouncedPrice],
	)

	const { data, isPending, isError, error, refetch } = usePublicCatalogQuery(filters)

	return (
		<div className="min-h-dvh bg-background font-sans text-foreground antialiased">
			<StorefrontHeader searchValue={searchDraft} onSearchChange={setSearchDraft} />
		
			<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
				<div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
					<StorefrontSidebar
						className="w-full shrink-0 lg:w-56"
						priceMin={priceMin}
						priceMax={priceMax}
						onPriceRangeChange={({ min, max }) => {
							setPriceMin(min)
							setPriceMax(max)
						}}
					/>
					<StorefrontProductGrid
						className="flex-1"
						products={data?.products ?? []}
						total={data?.total ?? 0}
						isPending={isPending}
						isError={isError}
						error={error instanceof Error ? error : error ? new Error(String(error)) : null}
						onRetry={() => void refetch()}
					/>
				</div>
			</div>
		</div>
	)
}

/** Página inicial — vitrine pública com React Query (isolamento do provider). */
export default function StorefrontPage() {
	const [client] = React.useState(createStorefrontQueryClient)
	return (
		<QueryClientProvider client={client}>
			<StorefrontCatalog />
		</QueryClientProvider>
	)
}
