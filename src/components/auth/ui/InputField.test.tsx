import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Mail } from "lucide-react"
import { describe, expect, it } from "vitest"

import { InputField } from "@/components/auth/ui/InputField"

describe("InputField", () => {
	it("renderiza label e ícone opcional", async () => {
		const user = userEvent.setup()
		render(
			<InputField
				id="f-email"
				label="E-mail"
				placeholder="a@b.com"
				startIcon={<Mail data-testid="ico" />}
			/>,
		)
		expect(screen.getByText("E-mail")).toBeInTheDocument()
		expect(screen.getByTestId("ico")).toBeInTheDocument()
		await user.type(screen.getByLabelText("E-mail"), "x@y.com")
		expect(screen.getByLabelText("E-mail")).toHaveValue("x@y.com")
	})
})
