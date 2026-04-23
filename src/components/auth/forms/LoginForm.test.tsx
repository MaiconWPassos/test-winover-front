import { render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { LoginForm } from "@/components/auth/forms/LoginForm"
import { useAuthStore } from "@/features/auth/store/authStore"

vi.mock("@/features/auth/application/redirectAfterAuth", () => ({
	redirectToDashboardAfterAuth: vi.fn(),
}))

vi.mock("@/features/auth/infrastructure/companyAuth.api", () => ({
	companyAuthApi: {
		register: vi.fn(),
		login: vi.fn(),
	},
}))

describe("LoginForm", () => {
	beforeEach(() => {
		useAuthStore.setState({
			active: "idle",
			registerError: null,
			loginError: null,
			company: null,
		})
	})

	it("usa POST urlencoded para /api/auth/login (sessão via redirect do browser)", () => {
		render(<LoginForm />)
		expect(screen.getByRole("heading", { name: /login do fornecedor/i })).toBeInTheDocument()
		const el = document.querySelector("form[action='/api/auth/login']") as HTMLFormElement | null
		expect(el).toBeTruthy()
		expect(el?.method.toLowerCase()).toBe("post")
		expect(el?.getAttribute("enctype")).toBe("application/x-www-form-urlencoded")
		expect(el?.querySelector("#login-email")).toHaveAttribute("name", "email")
		expect(el?.querySelector("#login-password")).toHaveAttribute("name", "password")
	})

	it("mostra erro vindo da store", () => {
		useAuthStore.setState({ loginError: "Falhou" })
		render(<LoginForm />)
		expect(screen.getByRole("alert")).toHaveTextContent("Falhou")
	})
})
