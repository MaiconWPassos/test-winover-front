import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import type { CartLine } from "@/features/cart/domain/cart.types"
import * as CartRules from "@/features/cart/domain/cart.rules"
import type { StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"

const STORAGE_KEY = "winover-cart-v1"

export type CartStore = {
	lines: CartLine[]
	addProduct: (product: StorefrontProductDto) => void
	setQuantity: (productId: number, quantity: number) => void
	removeProduct: (productId: number) => void
	applyServerCatalog: (products: StorefrontProductDto[]) => void
	clear: () => void
}

export const useCartStore = create<CartStore>()(
	persist(
		(set, get) => ({
			lines: [],
			addProduct: (product) => set({ lines: CartRules.addOrIncrementLine(get().lines, product) }),
			setQuantity: (productId, quantity) =>
				set({ lines: CartRules.setLineQuantity(get().lines, productId, quantity) }),
			removeProduct: (productId) => set({ lines: CartRules.removeLine(get().lines, productId) }),
			applyServerCatalog: (products) =>
				set({ lines: CartRules.mergeCatalogIntoLines(get().lines, products) }),
			clear: () => set({ lines: [] }),
		}),
		{
			name: STORAGE_KEY,
			storage: createJSONStorage(() => localStorage),
			partialize: (s) => ({ lines: s.lines }),
		},
	),
)

export function selectTotalQuantity(s: CartStore): number {
	return CartRules.totalItemCount(s.lines)
}

export function selectSubtotal(s: CartStore): number {
	return CartRules.subtotal(s.lines)
}
