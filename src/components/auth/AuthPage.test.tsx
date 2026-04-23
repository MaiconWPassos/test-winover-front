import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import AuthPage from "@/components/auth/AuthPage"

describe("AuthPage", () => {
	it("monta layout com login e cadastro", () => {
		render(<AuthPage />)
		expect(screen.getByRole("heading", { name: /login do fornecedor/i })).toBeInTheDocument()
		expect(screen.getByRole("heading", { name: /registre-se como fornecedor/i })).toBeInTheDocument()
	})
})
