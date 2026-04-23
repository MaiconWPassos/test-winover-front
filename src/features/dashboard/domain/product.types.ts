/** DTO de produto exposto pela API de listagem (camada de domínio do dashboard). */
export type ProductRow = {
	id: number
	name: string
	description: string
	price: number
	active: boolean
	createdAt: string
}
