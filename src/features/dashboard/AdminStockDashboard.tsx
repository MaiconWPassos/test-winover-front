"use client"

import * as React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import { StockDashboardPage } from "@/features/dashboard/StockDashboardPage"

function createDashboardQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: {
				retry: 1,
				refetchOnWindowFocus: false,
			},
		},
	})
}

export type AdminStockDashboardProps = {
	companyName: string
	/** Inversão de dependência opcional (ex.: testes). */
	queryClient?: QueryClient
}

export default function AdminStockDashboard({ companyName, queryClient: queryClientProp }: AdminStockDashboardProps) {
	const fallbackRef = React.useRef<QueryClient | null>(null)
	if (!fallbackRef.current) {
		fallbackRef.current = createDashboardQueryClient()
	}
	const queryClient = queryClientProp ?? fallbackRef.current

	return (
		<QueryClientProvider client={queryClient}>
			<StockDashboardPage companyName={companyName} />
		</QueryClientProvider>
	)
}

/** Reexport do tipo de domínio para consumidores que importavam deste arquivo. */
export type { ProductRow } from "@/features/dashboard/domain/product.types"
