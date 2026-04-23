/** Linha persistida no carrinho (preço pode ser atualizado ao abrir a página). */
export type CartLine = {
	productId: number
	quantity: number
	name: string
	description: string
	unitPrice: number
	createdAt: string
}
