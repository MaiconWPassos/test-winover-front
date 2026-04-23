import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { StockManagementHeader } from "@/features/dashboard/components/StockManagementHeader"

describe("StockManagementHeader", () => {
	it("propaga busca e clique em registrar", async () => {
		const user = userEvent.setup()
		const onSearchChange = vi.fn()
		const onRegister = vi.fn()
		render(
			<StockManagementHeader
				title="Estoque"
				subtitle="Sub"
				searchValue=""
				onSearchChange={onSearchChange}
				onRegister={onRegister}
			/>,
		)
		await user.type(screen.getByRole("textbox", { name: /buscar produtos/i }), "adubo")
		expect(onSearchChange).toHaveBeenCalled()
		await user.click(screen.getByRole("button", { name: /registrar novo produto/i }))
		expect(onRegister).toHaveBeenCalled()
	})
})
