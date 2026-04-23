const priceFormatter = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
})

export function formatProductPrice(value: number): string {
	return priceFormatter.format(value)
}

export function formatDisplaySku(productId: number): string {
	return `PRD-${String(productId).padStart(4, "0")}`
}

/** Valor inicial do campo de preço no formulário (decimal com vírgula). */
export function formatPriceInputFromNumber(value: number): string {
	return value.toFixed(2).replace(".", ",")
}
