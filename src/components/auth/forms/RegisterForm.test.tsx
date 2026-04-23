import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { RegisterForm } from "@/components/auth/forms/RegisterForm"
import { useAuthStore } from "@/features/auth/store/authStore"

vi.mock("@/features/auth/application/redirectAfterAuth", () => ({
	redirectToDashboardAfterAuth: vi.fn(),
}))

vi.mock("@/features/auth/infrastructure/companyAuth.api", () => ({
	companyAuthApi: {
		login: vi.fn(),
		register: vi.fn().mockResolvedValue({
			company: { id: 2, name: "Nova", email: "n@b.com", cnpj: "99888777000166" },
		}),
	},
}))

describe("RegisterForm", () => {
	beforeEach(() => {
		useAuthStore.setState({
			active: "idle",
			registerError: null,
			loginError: null,
			company: null,
		})
	})

	it("exige termos antes de enviar", async () => {
		const user = userEvent.setup()
		render(<RegisterForm />)
		await user.type(screen.getByLabelText("Nome da empresa"), "ACME")
		await user.type(screen.getByLabelText("E-mail comercial"), "acme@test.com")
		await user.type(screen.getByLabelText("CNPJ"), "11222333000181")
		await user.type(screen.getByLabelText("Senha"), "senha1234")
		await user.click(screen.getByRole("button", { name: /solicitar parceria/i }))
		expect(screen.getByText(/aceite os termos de serviço/i)).toBeInTheDocument()
	})

	it("envia cadastro quando termos aceitos", async () => {
		const user = userEvent.setup()
		render(<RegisterForm />)
		await user.type(screen.getByLabelText("Nome da empresa"), "ACME")
		await user.type(screen.getByLabelText("E-mail comercial"), "acme2@test.com")
		await user.type(screen.getByLabelText("CNPJ"), "11222333000181")
		await user.type(screen.getByLabelText("Senha"), "senha1234")
		const terms = screen.getByRole("checkbox")
		await user.click(terms)
		await user.click(screen.getByRole("button", { name: /solicitar parceria/i }))
		const { companyAuthApi } = await import("@/features/auth/infrastructure/companyAuth.api")
		expect(companyAuthApi.register).toHaveBeenCalled()
	})
})
