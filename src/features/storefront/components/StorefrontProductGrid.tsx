"use client"

import { Button } from "@/components/ui/button"
import type { StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"
import { StorefrontProductCard } from "@/features/storefront/components/StorefrontProductCard"
import { cn } from "@/lib/utils"

export type StorefrontProductGridProps = {
	products: StorefrontProductDto[]
	total: number
	isPending: boolean
	isError: boolean
	error: Error | null
	onRetry: () => void
	className?: string
}

export function StorefrontProductGrid({
	products,
	total,
	isPending,
	isError,
	error,
	onRetry,
	className,
}: StorefrontProductGridProps) {
	const showing = products.length

	return (
		<div className={cn("min-w-0 space-y-6", className)}>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
					Mostrando{" "}
					<span className="text-foreground">
						{showing} de {total}
					</span>{" "}
					itens
				</p>
				<label className="flex items-center gap-2 text-xs text-muted-foreground">
					Ordenar por:
					<select className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground" defaultValue="reco">
						<option value="reco">Recomendados</option>
						<option value="price-asc">Menor preço</option>
						<option value="price-desc">Maior preço</option>
					</select>
				</label>
			</div>

			{isError ? (
				<div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-8 text-center text-sm text-destructive">
					<p>{error?.message ?? "Erro ao carregar."}</p>
					<Button type="button" variant="outline" size="sm" className="mt-4" onClick={onRetry}>
						Tentar novamente
					</Button>
				</div>
			) : null}

			{isPending ? (
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<div key={i} className="animate-pulse space-y-3 rounded-2xl border border-border/60 p-3">
							<div className="aspect-[4/3] rounded-xl bg-muted" />
							<div className="h-4 w-[66%] rounded bg-muted" />
							<div className="h-3 w-1/3 rounded bg-muted" />
						</div>
					))}
				</div>
			) : (
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{products.map((p) => (
						<StorefrontProductCard key={p.id} product={p} />
					))}
				</div>
			)}

			{!isPending && !isError && products.length === 0 ? (
				<p className="py-16 text-center text-sm text-muted-foreground">Nenhum produto encontrado com os filtros atuais.</p>
			) : null}
		</div>
	)
}
