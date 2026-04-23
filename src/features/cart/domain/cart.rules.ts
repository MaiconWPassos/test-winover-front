import type { StorefrontProductDto } from "@/features/storefront/domain/publicCatalog.types"

import type { CartLine } from "./cart.types"

function lineFromProduct(product: StorefrontProductDto, quantity: number): CartLine {
	return {
		productId: product.id,
		quantity,
		name: product.name,
		description: product.description,
		unitPrice: product.price,
		createdAt: product.createdAt,
	}
}

/** Adiciona 1 unidade ou incrementa quantidade se o produto já existir (atualiza snapshot com o último preço visto). */
export function addOrIncrementLine(lines: CartLine[], product: StorefrontProductDto): CartLine[] {
	const idx = lines.findIndex((l) => l.productId === product.id)
	if (idx === -1) return [...lines, lineFromProduct(product, 1)]
	return lines.map((l, i) =>
		i === idx
			? {
					...l,
					quantity: l.quantity + 1,
					unitPrice: product.price,
					name: product.name,
					description: product.description,
					createdAt: product.createdAt,
				}
			: l,
	)
}

export function setLineQuantity(lines: CartLine[], productId: number, quantity: number): CartLine[] {
	if (quantity < 1) return removeLine(lines, productId)
	return lines.map((l) => (l.productId === productId ? { ...l, quantity } : l))
}

export function removeLine(lines: CartLine[], productId: number): CartLine[] {
	return lines.filter((l) => l.productId !== productId)
}

/** Atualiza preço e metadados a partir do catálogo atual (produtos ausentes mantêm a linha). */
export function mergeCatalogIntoLines(lines: CartLine[], products: StorefrontProductDto[]): CartLine[] {
	const byId = new Map(products.map((p) => [p.id, p]))
	return lines.map((line) => {
		const p = byId.get(line.productId)
		if (!p) return line
		return {
			...line,
			unitPrice: p.price,
			name: p.name,
			description: p.description,
			createdAt: p.createdAt,
		}
	})
}

export function totalItemCount(lines: CartLine[]): number {
	return lines.reduce((acc, l) => acc + l.quantity, 0)
}

export function subtotal(lines: CartLine[]): number {
	return lines.reduce((acc, l) => acc + l.unitPrice * l.quantity, 0)
}
