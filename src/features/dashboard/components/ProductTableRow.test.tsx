import type { ReactElement } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ProductTableRow } from "@/features/dashboard/components/ProductTableRow"
import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { Table, TableBody } from "@/components/ui/table"

function renderRow(ui: ReactElement) {
	return render(
		<Table>
			<TableBody>{ui}</TableBody>
		</Table>,
	)
}

const sample: ProductRow = {
	id: 3,
	name: "Semente",
	description: "Híbrido",
	price: 120,
	active: true,
	createdAt: "2026-01-01T00:00:00.000Z",
}

describe("ProductTableRow", () => {
	it("exibe dados e alterna switch", async () => {
		const user = userEvent.setup()
		const onActiveChange = vi.fn()
		renderRow(<ProductTableRow product={sample} onActiveChange={onActiveChange} isMutating={false} />)
		expect(screen.getByText("Semente")).toBeInTheDocument()
		expect(screen.getByText("PRD-0003")).toBeInTheDocument()
		await user.click(screen.getByRole("switch", { name: /ativo: semente/i }))
		expect(onActiveChange).toHaveBeenCalledWith(3, false)
	})

	it("dispara onEdit ao escolher menu", async () => {
		const user = userEvent.setup()
		const onEdit = vi.fn()
		renderRow(<ProductTableRow product={sample} onActiveChange={vi.fn()} onEdit={onEdit} isMutating={false} />)
		await user.click(screen.getByRole("button", { name: /ações/i }))
		await user.click(await screen.findByRole("menuitem", { name: /editar/i }))
		expect(onEdit).toHaveBeenCalledWith(sample)
	})
})
