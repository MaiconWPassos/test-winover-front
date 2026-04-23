import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Input } from "@/components/ui/input"

describe("Input", () => {
	it("aceita digitação", async () => {
		const user = userEvent.setup()
		render(<Input placeholder="buscar" aria-label="Campo" />)
		const el = screen.getByRole("textbox", { name: "Campo" })
		await user.type(el, "milho")
		expect(el).toHaveValue("milho")
	})
})
