"use client"

import { PriceRangeSlider } from "@/features/storefront/components/PriceRangeSlider"
import {
	STOREFRONT_PRICE_SLIDER_MAX,
	STOREFRONT_PRICE_SLIDER_MIN,
} from "@/features/storefront/domain/publicCatalog.constants"
import { cn } from "@/lib/utils"

export type StorefrontSidebarProps = {
	priceMin: number
	priceMax: number
	onPriceRangeChange: (next: { min: number; max: number }) => void
	className?: string
}

export function StorefrontSidebar({ priceMin, priceMax, onPriceRangeChange, className }: StorefrontSidebarProps) {
	return (
		<aside className={cn("space-y-8 text-sm", className)}>
			<div>
				<h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Faixa de preço</h2>
				<PriceRangeSlider
					minBound={STOREFRONT_PRICE_SLIDER_MIN}
					maxBound={STOREFRONT_PRICE_SLIDER_MAX}
					valueMin={priceMin}
					valueMax={priceMax}
					onChange={onPriceRangeChange}
				/>
			</div>

			<div>
				<h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Disponibilidade</h2>
				<label className="flex cursor-default items-center gap-2 text-muted-foreground">
					<input type="checkbox" checked disabled className="rounded border-border" />
					Apenas em estoque
				</label>
			</div>
		</aside>
	)
}
