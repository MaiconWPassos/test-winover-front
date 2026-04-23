import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { AdminDashboardSidebarPanel } from "@/features/dashboard/components/AdminDashboardSidebar"

describe("AdminDashboardSidebarPanel", () => {
	it("link Sair aponta para logout e depois /auth", () => {
		render(<AdminDashboardSidebarPanel companyName="Agro SA" />)
		const sair = screen.getByRole("link", { name: /^sair$/i })
		expect(sair).toHaveAttribute("href", "/api/auth/logout")
	})

	it("renderiza empresa e chama onAddProduct", async () => {
		const user = userEvent.setup()
		const onAdd = vi.fn()
		render(<AdminDashboardSidebarPanel companyName="Agro SA" onAddProduct={onAdd} />)
		expect(screen.getByText("Agro SA")).toBeInTheDocument()
		await user.click(screen.getByRole("button", { name: /adicionar produto/i }))
		expect(onAdd).toHaveBeenCalled()
	})
})
