import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import AdminStockDashboard from "@/features/dashboard/AdminStockDashboard"

vi.mock("@/features/dashboard/hooks/useProductsQuery", () => ({
	useProductsQuery: () => ({
		data: [],
		isPending: false,
		isError: false,
		error: null,
		refetch: vi.fn(),
	}),
}))

vi.mock("@/features/dashboard/hooks/useUpdateProductActive", () => ({
	useUpdateProductActive: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}))

describe("AdminStockDashboard", () => {
	it("renderiza fluxo de estoque", () => {
		render(<AdminStockDashboard companyName="Empresa X" />)
		expect(screen.getByRole("heading", { name: /gestão de estoque/i })).toBeInTheDocument()
		expect(screen.getAllByText("Empresa X").length).toBeGreaterThanOrEqual(1)
	})
})
