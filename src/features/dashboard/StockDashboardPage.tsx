"use client"

import * as React from "react"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AdminDashboardSidebar } from "@/features/dashboard/components/AdminDashboardSidebar"
import { DashboardMobileNavDrawer } from "@/features/dashboard/components/DashboardMobileNavDrawer"
import { ProductFormDialog } from "@/features/dashboard/components/ProductFormDialog"
import { ProductInventoryCard } from "@/features/dashboard/components/ProductInventoryCard"
import { StockManagementHeader } from "@/features/dashboard/components/StockManagementHeader"
import { useProductsQuery } from "@/features/dashboard/hooks/useProductsQuery"
import { useStockListState } from "@/features/dashboard/hooks/useStockListState"
import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { useUpdateProductActive } from "@/features/dashboard/hooks/useUpdateProductActive"

const PAGE_SIZE = 5

export type StockDashboardPageProps = {
	companyName: string
}

/**
 * Orquestra dados e UI do estoque (composição fina — cada dependência tem SRP próprio).
 */
export function StockDashboardPage({ companyName }: StockDashboardPageProps) {
	const [createOpen, setCreateOpen] = React.useState(false)
	const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
	const [editingProduct, setEditingProduct] = React.useState<ProductRow | null>(null)
	const { data: products = [], isPending, isError, error, refetch } = useProductsQuery()
	const updateActive = useUpdateProductActive()
	const {
		search,
		setSearch,
		setPage,
		slice,
		total,
		rangeFrom,
		rangeTo,
		safePage,
		pageCount,
	} = useStockListState(products, PAGE_SIZE)

	const openCreateProduct = React.useCallback(() => {
		setEditingProduct(null)
		setCreateOpen(true)
	}, [])

	return (
		<>
			<div className="flex min-h-dvh w-full flex-col bg-muted/50 lg:flex-row">
				<header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/95 px-3 backdrop-blur-md supports-backdrop-filter:bg-background/90 lg:hidden">
					<Button
						type="button"
						variant="outline"
						size="icon-sm"
						aria-expanded={mobileNavOpen}
						aria-label="Abrir menu de navegação"
						onClick={() => setMobileNavOpen(true)}
					>
						<Menu className="size-5" />
					</Button>
					<span className="min-w-0 truncate text-sm font-semibold tracking-tight">Portal do Fornecedor</span>
				</header>

				<AdminDashboardSidebar companyName={companyName} onAddProduct={openCreateProduct} />

				<DashboardMobileNavDrawer
					open={mobileNavOpen}
					onOpenChange={setMobileNavOpen}
					companyName={companyName}
					onAddProduct={openCreateProduct}
				/>

				<div className="flex min-h-0 min-w-0 flex-1 flex-col">
					<StockManagementHeader
						title="Gestão de estoque"
						subtitle="Visualize e controle o catálogo de produtos da sua empresa em um só lugar."
						searchValue={search}
						onSearchChange={setSearch}
						onRegister={openCreateProduct}
					/>
					<main className="flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 md:px-10">
						<ProductInventoryCard
							isPending={isPending}
							isError={isError}
							error={error instanceof Error ? error : error ? new Error(String(error)) : null}
							onRetry={() => void refetch()}
							slice={slice}
							total={total}
							rangeFrom={rangeFrom}
							rangeTo={rangeTo}
							safePage={safePage}
							pageCount={pageCount}
							onPageChange={setPage}
							onActiveChange={(id, active) => updateActive.mutate({ id, active })}
							onEditProduct={(p) => {
								/* Deferir após fechar o menu Radix evita conflito de foco com o Dialog. */
								queueMicrotask(() => {
									setEditingProduct(p)
									setCreateOpen(true)
								})
							}}
							isMutating={updateActive.isPending}
						/>
					</main>
				</div>
			</div>
			<ProductFormDialog
				open={createOpen}
				onOpenChange={(open) => {
					setCreateOpen(open)
					if (!open) setEditingProduct(null)
				}}
				editingProduct={editingProduct}
				onCreated={() => setPage(1)}
			/>
		</>
	)
}
