"use client"

import { Heart, ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCartStore } from "@/features/cart/store/cartStore"
import { formatProductPrice } from "@/features/dashboard/formatters/productFormatters"
import type { StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"
import { cn } from "@/lib/utils"

function isNewProduct(createdAtIso: string): boolean {
	const age = Date.now() - new Date(createdAtIso).getTime()
	return age < 21 * 24 * 60 * 60 * 1000
}

export function StorefrontProductCard({ product, className }: { product: StorefrontProductDto; className?: string }) {
	const addProduct = useCartStore((s) => s.addProduct)
	const isNew = isNewProduct(product.createdAt)
	const badge = isNew ? "Novidade" : product.id % 3 === 0 ? "Edição limitada" : null

	return (
		<article
			className={cn(
				"group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-shadow hover:shadow-md",
				className,
			)}
		>
			<div className="relative aspect-[4/3] bg-gradient-to-br from-muted to-muted/40">
				{badge ? (
					<span
						className={cn(
							"absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
							isNew ? "bg-teal-500 text-white" : "bg-amber-100 text-amber-950 dark:bg-amber-900/40 dark:text-amber-100",
						)}
					>
						{badge}
					</span>
				) : null}
				<Button
					type="button"
					size="icon-sm"
					variant="secondary"
					className="absolute top-2 right-2 rounded-full opacity-80 shadow-sm"
					aria-label="Favoritar"
				>
					<Heart className="size-4" />
				</Button>
				<div className="flex h-full items-center justify-center text-4xl font-semibold text-muted-foreground/40">
					{product.name.slice(0, 1)}
				</div>
			</div>
			<div className="flex flex-1 flex-col gap-1 p-4">
				<div className="flex items-start justify-between gap-2">
					<div className="min-w-0">
						<h3 className="truncate font-semibold text-foreground">{product.name}</h3>
						<p className="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>
					</div>
					<p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{formatProductPrice(product.price)}</p>
				</div>
				<Button
					type="button"
					size="sm"
					className="mt-3 w-full gap-2 bg-teal-600 text-white hover:bg-teal-600/90"
					onClick={() => addProduct(product)}
				>
					<ShoppingBag className="size-4" />
					Adicionar ao carrinho
				</Button>
			</div>
		</article>
	)
}
