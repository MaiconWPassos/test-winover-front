"use client"

import { Download, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
	Card,
	CardAction,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import { ProductTableRow } from "@/features/dashboard/components/ProductTableRow"
import type { ProductRow } from "@/features/dashboard/domain/product.types"

export type ProductInventoryCardProps = {
	isPending: boolean
	isError: boolean
	error: Error | null
	onRetry: () => void
	slice: ProductRow[]
	total: number
	rangeFrom: number
	rangeTo: number
	safePage: number
	pageCount: number
	onPageChange: (page: number) => void
	onActiveChange: (id: number, active: boolean) => void
	onEditProduct?: (product: ProductRow) => void
	isMutating: boolean
}

export function ProductInventoryCard({
	isPending,
	isError,
	error,
	onRetry,
	slice,
	total,
	rangeFrom,
	rangeTo,
	safePage,
	pageCount,
	onPageChange,
	onActiveChange,
	onEditProduct,
	isMutating,
}: ProductInventoryCardProps) {
	return (
		<Card className="overflow-hidden shadow-sm">
			<CardHeader className="flex-row items-center justify-between border-b border-border/60 pb-4">
				<CardTitle className="text-base font-semibold">Inventário de produtos</CardTitle>
				<CardAction className="flex gap-1">
					<Button type="button" variant="ghost" size="icon-sm" aria-label="Filtros">
						<SlidersHorizontal className="size-4" />
					</Button>
					<Button type="button" variant="ghost" size="icon-sm" aria-label="Exportar">
						<Download className="size-4" />
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="px-0 pb-0">
				{isError ? (
					<div className="px-4 py-10 text-center text-sm text-muted-foreground">
						<p>{error?.message ?? "Erro ao carregar."}</p>
						<Button type="button" variant="outline" size="sm" className="mt-4" onClick={onRetry}>
							Tentar novamente
						</Button>
					</div>
				) : (
					<Table>
						<TableHeader>
							<TableRow className="hover:bg-transparent">
								<TableHead className="min-w-[220px] pl-6 whitespace-normal">Nome do produto</TableHead>
								<TableHead>SKU</TableHead>
								<TableHead className="text-right">Preço</TableHead>
								<TableHead>Status</TableHead>
								<TableHead className="pr-6 text-right">Ações</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{isPending ? (
								<TableRow>
									<TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
										Carregando…
									</TableCell>
								</TableRow>
							) : null}
							{!isPending && slice.length === 0 ? (
								<TableRow>
									<TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
										Nenhum produto encontrado.
									</TableCell>
								</TableRow>
							) : null}
							{!isPending &&
								slice.map((p) => (
									<ProductTableRow
										key={p.id}
										product={p}
										onActiveChange={onActiveChange}
										onEdit={onEditProduct}
										isMutating={isMutating}
									/>
								))}
						</TableBody>
					</Table>
				)}
			</CardContent>
			<CardFooter className="flex flex-col gap-3 border-t border-border/60 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-xs text-muted-foreground">
					Mostrando {rangeFrom}-{rangeTo} de {total} produto{total === 1 ? "" : "s"}
				</p>
				<div className="flex gap-2">
					<Button
						type="button"
						variant="outline"
						size="sm"
						disabled={safePage <= 1}
						onClick={() => onPageChange(Math.max(1, safePage - 1))}
					>
						Anterior
					</Button>
					<Button
						type="button"
						size="sm"
						disabled={safePage >= pageCount}
						onClick={() => onPageChange(Math.min(pageCount, safePage + 1))}
					>
						Próximo
					</Button>
				</div>
			</CardFooter>
		</Card>
	)
}
