"use client"

import { LogIn, Menu, Search, ShoppingCart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { selectTotalQuantity, useCartStore } from "@/features/cart/store/cartStore"
import { cn } from "@/lib/utils"

export type StorefrontHeaderProps = {
	searchValue: string
	onSearchChange: (value: string) => void
	/** Quando falso, oculta a busca (ex.: página do carrinho). */
	showSearch?: boolean
	className?: string
}

const nav = ["Loja", "Destaques", "Sobre"] as const

function CartNavButton({ className }: { className?: string }) {
	const qty = useCartStore(selectTotalQuantity)
	return (
		<Button type="button" variant="ghost" size="icon-sm" className={cn("relative", className)} asChild>
			<a href="/cart" aria-label={`Carrinho, ${qty} itens`}>
				<ShoppingCart className="size-5" />
				{qty > 0 ? (
					<span
						className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white tabular-nums"
						aria-live="polite"
					>
						{qty > 99 ? "99+" : qty}
					</span>
				) : null}
			</a>
		</Button>
	)
}

export function StorefrontHeader({
	searchValue,
	onSearchChange,
	showSearch = true,
	className,
}: StorefrontHeaderProps) {
	return (
		<header className={cn("border-b border-border/80 bg-background/95 backdrop-blur-md", className)}>
			<div className="mx-auto max-w-7xl space-y-4 px-4 py-4 sm:px-6">
				<div
					className={cn(
						"grid grid-cols-1 items-center gap-4",
						showSearch && "lg:grid-cols-[minmax(0,1fr)_minmax(240px,480px)_minmax(0,1fr)]",
						!showSearch && "lg:grid-cols-[minmax(0,1fr)_auto]",
					)}
				>
					<div className="flex items-center justify-between gap-3 lg:justify-start">
						<Button variant="link" className="h-auto p-0 font-heading text-lg font-bold tracking-[0.2em] text-foreground" asChild>
							<a href="/">Winover Marketplace</a>
						</Button>
						<Button type="button" variant="ghost" size="icon-sm" className="lg:hidden" aria-label="Menu">
							<Menu className="size-5" />
						</Button>
					</div>

					{showSearch ? (
						<div className="relative order-last w-full lg:order-0">
							<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
							<Input
								type="search"
								placeholder="Buscar produtos…"
								value={searchValue}
								onChange={(e) => onSearchChange(e.target.value)}
								className="h-10 w-full border-border/80 bg-muted/40 pr-3 pl-10 text-sm"
								aria-label="Buscar produtos"
							/>
						</div>
					) : null}

					<div className="hidden items-center justify-end gap-2 lg:flex lg:order-0">
						<CartNavButton />
						<Button variant="outline" size="sm" className="gap-1.5" asChild>
							<a href="/auth">
								<LogIn className="size-3.5" />
								Entrar
							</a>
						</Button>
					</div>
				</div>

				<nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
					{nav.map((item) => (
						<span
							key={item}
							className={cn(
								"cursor-default border-b-2 border-transparent pb-1 transition-colors",
								item === "Loja" && "border-teal-500 text-foreground",
							)}
						>
							{item}
						</span>
					))}
				</nav>

				<div className="flex justify-end gap-2 lg:hidden">
					<CartNavButton />
					<Button variant="outline" size="sm" className="gap-1.5" asChild>
						<a href="/auth">
							<LogIn className="size-3.5" />
							Entrar
						</a>
					</Button>
				</div>
			</div>
		</header>
	)
}
