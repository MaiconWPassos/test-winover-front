import type { StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"

/** Porta para obter preços atuais (DIP — a store não conhece HTTP). */
export type ICartProductPriceSource = {
	fetchByProductIds(ids: number[]): Promise<StorefrontProductDto[]>
}

/** Implementação via API pública (`ids=1,2,3`). */
export class HttpCartProductPriceSource implements ICartProductPriceSource {
	async fetchByProductIds(ids: number[]): Promise<StorefrontProductDto[]> {
		if (ids.length === 0) return []
		const qs = new URLSearchParams({ ids: ids.join(",") })
		const res = await fetch(`/api/public/products?${qs.toString()}`, { credentials: "omit" })
		if (!res.ok) {
			const err = (await res.json().catch(() => ({}))) as { error?: string }
			throw new Error(err.error ?? "Não foi possível atualizar os preços.")
		}
		const data = (await res.json()) as {
			ok?: boolean
			products?: StorefrontProductDto[]
		}
		if (!data.ok || !data.products) {
			throw new Error("Resposta inválida do catálogo.")
		}
		return data.products
	}
}
