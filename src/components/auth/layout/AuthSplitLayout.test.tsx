import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AuthSplitLayout } from "@/components/auth/layout/AuthSplitLayout"

describe("AuthSplitLayout", () => {
	it("renderiza painéis de cadastro e login", () => {
		render(
			<AuthSplitLayout registerPanel={<div>Cadastro aqui</div>} loginPanel={<div>Login aqui</div>} />,
		)
		expect(screen.getByText("Cadastro aqui")).toBeInTheDocument()
		expect(screen.getByText("Login aqui")).toBeInTheDocument()
	})
})
