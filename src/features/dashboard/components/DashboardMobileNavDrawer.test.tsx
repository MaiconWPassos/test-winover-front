import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { DashboardMobileNavDrawer } from "@/features/dashboard/components/DashboardMobileNavDrawer"

describe("DashboardMobileNavDrawer", () => {
	it("backdrop fecha o menu", async () => {
		const user = userEvent.setup()
		const onOpenChange = vi.fn()
		render(
			<DashboardMobileNavDrawer open onOpenChange={onOpenChange} companyName="Cia" onAddProduct={vi.fn()} />,
		)
		expect(screen.getByRole("dialog", { name: /menu de navegação/i })).toBeInTheDocument()
		await user.click(screen.getByRole("button", { name: /fechar menu/i }))
		expect(onOpenChange).toHaveBeenCalledWith(false)
	})
})
