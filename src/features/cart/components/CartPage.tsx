"use client"

import * as React from "react"
import { Minus, Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { HttpCartProductPriceSource } from "@/features/cart/infrastructure/cartProductPriceSource"
import { selectSubtotal, selectTotalQuantity, useCartStore } from "@/features/cart/store/cartStore"
import { formatProductPrice } from "@/features/dashboard/formatters/productFormatters"
import { StorefrontHeader } from "@/features/storefront/components/StorefrontHeader"

const priceSource = new HttpCartProductPriceSource()

export default function CartPage() {
	const lines = useCartStore((s) => s.lines)
	const setQuantity = useCartStore((s) => s.setQuantity)
	const removeProduct = useCartStore((s) => s.removeProduct)
	const applyServerCatalog = useCartStore((s) => s.applyServerCatalog)
	const totalQty = useCartStore(selectTotalQuantity)
	const subtotalVal = useCartStore(selectSubtotal)
	const [priceError, setPriceError] = React.useState<string | null>(null)
	const [pricePending, setPricePending] = React.useState(true)

	React.useEffect(() => {
		let cancelled = false
		const run = async () => {
			setPriceError(null)
			setPricePending(true)
			try {
				await useCartStore.persist.rehydrate()
				if (cancelled) return
				const ids = [...new Set(useCartStore.getState().lines.map((l) => l.productId))]
				if (ids.length === 0) {
					setPricePending(false)
					return
				}
				const products = await priceSource.fetchByProductIds(ids)
				if (cancelled) return
				applyServerCatalog(products)
			} catch (e) {
				if (!cancelled) {
					setPriceError(e instanceof Error ? e.message : "Erro ao atualizar preços.")
				}
			} finally {
				if (!cancelled) setPricePending(false)
			}
		}
		void run()
		return () => {
			cancelled = true
		}
	}, [applyServerCatalog])

	return (
		<div className="min-h-dvh bg-background font-sans text-foreground antialiased">
			<StorefrontHeader showSearch={false} searchValue="" onSearchChange={() => {}} />
			<main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
				<div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<h1 className="font-heading text-2xl font-semibold tracking-tight">Carrinho</h1>
						<p className="text-sm text-muted-foreground">
							{totalQty === 0 ? "Seu carrinho está vazio." : `${totalQty} ${totalQty === 1 ? "item" : "itens"} no carrinho`}
						</p>
					</div>
					<Button variant="outline" size="sm" asChild>
						<a href="/">Continuar comprando</a>
					</Button>
				</div>

				{priceError ? (
					<p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
						{priceError}
					</p>
				) : null}
				{pricePending && lines.length > 0 ? (
					<p className="mb-4 text-xs text-muted-foreground">Atualizando preços com o catálogo atual…</p>
				) : null}

				{lines.length === 0 ? (
					<Card>
						<CardContent className="py-12 text-center text-sm text-muted-foreground">
							Explore a vitrine e adicione produtos ao carrinho.
						</CardContent>
					</Card>
				) : (
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Itens</CardTitle>
						</CardHeader>
						<CardContent className="space-y-6">
							<ul className="divide-y divide-border">
								{lines.map((line) => (
									<li key={line.productId} className="py-6 first:pt-0 last:pb-0">
										<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
											<div className="min-w-0 flex-1">
												<p className="font-medium text-foreground">{line.name}</p>
												<p className="line-clamp-2 text-xs text-muted-foreground">{line.description}</p>
												<p className="mt-1 text-sm tabular-nums text-muted-foreground">
													{formatProductPrice(line.unitPrice)} cada
												</p>
											</div>
											<div className="flex items-center gap-2 sm:flex-col sm:items-end">
												<div className="flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
													<Button
														type="button"
														variant="ghost"
														size="icon-xs"
														className="size-7"
														aria-label="Diminuir quantidade"
														onClick={() => setQuantity(line.productId, line.quantity - 1)}
													>
														<Minus className="size-3.5" />
													</Button>
													<span className="min-w-8 text-center text-sm font-medium tabular-nums">{line.quantity}</span>
													<Button
														type="button"
														variant="ghost"
														size="icon-xs"
														className="size-7"
														aria-label="Aumentar quantidade"
														onClick={() => setQuantity(line.productId, line.quantity + 1)}
													>
														<Plus className="size-3.5" />
													</Button>
												</div>
												<Button
													type="button"
													variant="ghost"
													size="sm"
													className="text-destructive hover:text-destructive"
													onClick={() => removeProduct(line.productId)}
												>
													<Trash2 className="mr-1 size-4" />
													Remover
												</Button>
											</div>
										</div>
										<p className="mt-2 text-right text-sm font-semibold tabular-nums">
											Subtotal: {formatProductPrice(line.unitPrice * line.quantity)}
										</p>
									</li>
								))}
							</ul>
						</CardContent>
						<CardFooter className="flex flex-col items-stretch gap-1 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
							<span className="text-sm text-muted-foreground">Total estimado</span>
							<span className="text-lg font-semibold tabular-nums">{formatProductPrice(subtotalVal)}</span>
						</CardFooter>
					</Card>
				)}
			</main>
		</div>
	)
}
