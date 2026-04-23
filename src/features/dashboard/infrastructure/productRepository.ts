import type { CreateProductApiBody } from "@/features/dashboard/domain/productCreate.schema"
import type { ProductRow } from "@/features/dashboard/domain/product.types"

export type UpdateProductApiBody = {
	name: string
	description: string
	price: number
	active: boolean
}

function redirectToAuth(): void {
	window.location.assign("/auth")
}

/**
 * Acesso HTTP aos produtos da empresa (substituível em testes via mock do módulo).
 */
export async function listCompanyProducts(): Promise<ProductRow[]> {
	const res = await fetch("/api/products", { credentials: "same-origin" })
	if (res.status === 401) {
		redirectToAuth()
		throw new Error("Não autenticado")
	}
	if (!res.ok) {
		throw new Error("Não foi possível carregar os produtos.")
	}
	const data = (await res.json()) as { ok?: boolean; products?: ProductRow[] }
	return data.products ?? []
}

export async function createCompanyProduct(body: CreateProductApiBody): Promise<ProductRow> {
	const res = await fetch("/api/products", {
		method: "POST",
		credentials: "same-origin",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	})
	if (res.status === 401) {
		redirectToAuth()
		throw new Error("Não autenticado")
	}
	if (!res.ok) {
		const err = (await res.json().catch(() => ({}))) as { error?: string }
		throw new Error(err.error ?? "Não foi possível cadastrar o produto.")
	}
	const data = (await res.json()) as { ok?: boolean; product?: ProductRow }
	if (!data.product) {
		throw new Error("Resposta inválida do servidor.")
	}
	return data.product
}

export async function setCompanyProductActive(id: number, active: boolean): Promise<void> {
	const res = await fetch(`/api/products/${id}`, {
		method: "PATCH",
		credentials: "same-origin",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ active }),
	})
	if (res.status === 401) {
		redirectToAuth()
		throw new Error("Não autenticado")
	}
	if (!res.ok) {
		const err = (await res.json().catch(() => ({}))) as { error?: string }
		throw new Error(err.error ?? "Erro ao atualizar status.")
	}
}

export async function updateCompanyProduct(id: number, body: UpdateProductApiBody): Promise<ProductRow> {
	const res = await fetch(`/api/products/${id}`, {
		method: "PATCH",
		credentials: "same-origin",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	})
	if (res.status === 401) {
		redirectToAuth()
		throw new Error("Não autenticado")
	}
	if (!res.ok) {
		const err = (await res.json().catch(() => ({}))) as { error?: string }
		throw new Error(err.error ?? "Não foi possível atualizar o produto.")
	}
	const data = (await res.json()) as { ok?: boolean; product?: ProductRow }
	if (!data.product) {
		throw new Error("Resposta inválida do servidor.")
	}
	return data.product
}
