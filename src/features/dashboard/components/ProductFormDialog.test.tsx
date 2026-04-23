import { screen, waitFor } from "@testing-library/react"
import userEvent, { PointerEventsCheckLevel } from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { ProductFormDialog } from "@/features/dashboard/components/ProductFormDialog"
import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { renderWithQueryClient } from "@/test/renderWithQueryClient"

const { createMutateAsync, updateMutateAsync } = vi.hoisted(() => ({
	createMutateAsync: vi.fn().mockResolvedValue(undefined),
	updateMutateAsync: vi.fn().mockResolvedValue(undefined),
}))

vi.mock("@/features/dashboard/hooks/useCreateProduct", () => ({
	useCreateProduct: () => ({
		mutateAsync: createMutateAsync,
		isPending: false,
	}),
}))

vi.mock("@/features/dashboard/hooks/useUpdateProduct", () => ({
	useUpdateProduct: () => ({
		mutateAsync: updateMutateAsync,
		isPending: false,
	}),
}))

describe("ProductFormDialog", () => {
	beforeEach(() => {
		createMutateAsync.mockClear()
		updateMutateAsync.mockClear()
	})

	it("cadastra produto e fecha modal", async () => {
		const user = userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never })
		const onOpenChange = vi.fn()
		renderWithQueryClient(<ProductFormDialog open onOpenChange={onOpenChange} />)
		await user.click(screen.getByLabelText("Nome"))
		await user.type(screen.getByLabelText("Nome"), "Novo")
		await user.click(screen.getByLabelText("Descrição"))
		await user.type(screen.getByLabelText("Descrição"), "Descrição longa")
		await user.click(screen.getByLabelText(/preço/i))
		await user.type(screen.getByLabelText(/preço/i), "10,00")
		await user.click(screen.getByRole("button", { name: /salvar produto/i }))
		await waitFor(() =>
			expect(createMutateAsync).toHaveBeenCalledWith(
				expect.objectContaining({
					name: "Novo",
					description: "Descrição longa",
					price: 10,
					active: true,
				}),
			),
		)
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
		expect(updateMutateAsync).not.toHaveBeenCalled()
	})

	it("atualiza produto em modo edição", async () => {
		const user = userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never })
		const onOpenChange = vi.fn()
		const row: ProductRow = {
			id: 2,
			name: "Nome antigo",
			description: "Desc antiga",
			price: 15.5,
			active: true,
			createdAt: "2026-01-01T00:00:00.000Z",
		}
		renderWithQueryClient(<ProductFormDialog open onOpenChange={onOpenChange} editingProduct={row} />)
		expect(screen.getByRole("heading", { name: /editar produto/i })).toBeInTheDocument()
		const nameInput = screen.getByLabelText("Nome")
		await user.clear(nameInput)
		await user.type(nameInput, "Nome novo")
		await user.click(screen.getByRole("button", { name: /salvar alterações/i }))
		await waitFor(() =>
			expect(updateMutateAsync).toHaveBeenCalledWith({
				id: 2,
				body: expect.objectContaining({
					name: "Nome novo",
					description: "Desc antiga",
					price: 15.5,
					active: true,
				}),
			}),
		)
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
		expect(createMutateAsync).not.toHaveBeenCalled()
	})
})
