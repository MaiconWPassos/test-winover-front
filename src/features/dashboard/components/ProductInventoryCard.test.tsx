import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ProductInventoryCard } from "@/features/dashboard/components/ProductInventoryCard"
import type { ProductRow } from "@/features/dashboard/domain/product.types"

const rows: ProductRow[] = [
	{
		id: 1,
		name: "Adubo orgânico",
		description: "Linha premium",
		price: 10,
		active: true,
		createdAt: "",
	},
]

describe("ProductInventoryCard", () => {
	it("lista produtos e paginação", async () => {
		const user = userEvent.setup()
		const onPageChange = vi.fn()
		render(
			<ProductInventoryCard
				isPending={false}
				isError={false}
				error={null}
				onRetry={vi.fn()}
				slice={rows}
				total={1}
				rangeFrom={1}
				rangeTo={1}
				safePage={1}
				pageCount={2}
				onPageChange={onPageChange}
				onActiveChange={vi.fn()}
				isMutating={false}
			/>,
		)
		expect(screen.getByText("Linha premium")).toBeInTheDocument()
		await user.click(screen.getByRole("button", { name: /próximo/i }))
		expect(onPageChange).toHaveBeenCalled()
	})

	it("mostra estado de erro", () => {
		render(
			<ProductInventoryCard
				isPending={false}
				isError
				error={new Error("falhou")}
				onRetry={vi.fn()}
				slice={[]}
				total={0}
				rangeFrom={0}
				rangeTo={0}
				safePage={1}
				pageCount={1}
				onPageChange={vi.fn()}
				onActiveChange={vi.fn()}
				isMutating={false}
			/>,
		)
		expect(screen.getByText("falhou")).toBeInTheDocument()
	})
})
