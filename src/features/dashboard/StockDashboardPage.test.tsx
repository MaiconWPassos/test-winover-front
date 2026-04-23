import { screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StockDashboardPage } from "@/features/dashboard/StockDashboardPage"
import { renderWithQueryClient } from "@/test/renderWithQueryClient"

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

describe("StockDashboardPage", () => {
	it("exibe cabeçalho mobile e área principal", () => {
		renderWithQueryClient(<StockDashboardPage companyName="Loja" />)
		expect(screen.getByRole("button", { name: /abrir menu de navegação/i })).toBeInTheDocument()
		expect(screen.getByRole("heading", { name: /gestão de estoque/i })).toBeInTheDocument()
	})
})
