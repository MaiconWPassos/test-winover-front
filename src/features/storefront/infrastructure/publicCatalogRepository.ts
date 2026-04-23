import type { PublicCatalogFilters } from "@/features/storefront/domain/publicCatalog.types"
import type { PublicCatalogResponse } from "@/features/storefront/domain/publicCatalog.types"

/** Serializa filtros para query string da API pública. */
export function serializePublicCatalogParams(f: PublicCatalogFilters): string {
	const p = new URLSearchParams()
	const q = f.q.trim()
	if (q) p.set("q", q)
	if (f.minPrice > 0) p.set("minPrice", String(f.minPrice))
	if (f.maxPrice < 1_000_000) p.set("maxPrice", String(f.maxPrice))
	return p.toString()
}

export async function fetchPublicCatalog(filters: PublicCatalogFilters): Promise<PublicCatalogResponse> {
	const qs = serializePublicCatalogParams(filters)
	const url = qs ? `/api/public/products?${qs}` : "/api/public/products"
	const res = await fetch(url, { credentials: "omit" })
	if (!res.ok) {
		const err = (await res.json().catch(() => ({}))) as { error?: string }
		throw new Error(err.error ?? "Não foi possível carregar o catálogo.")
	}
	const data = (await res.json()) as {
		ok?: boolean
		products?: PublicCatalogResponse["products"]
		total?: number
	}
	if (!data.ok || !data.products || typeof data.total !== "number") {
		throw new Error("Resposta inválida do catálogo.")
	}
	return {
		products: data.products,
		total: data.total,
	}
}
