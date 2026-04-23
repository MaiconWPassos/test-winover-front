import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Button } from "@/components/ui/button"

describe("Button", () => {
	it("renderiza rótulo e responde a clique", async () => {
		const user = userEvent.setup()
		const onClick = vi.fn()
		render(<Button onClick={onClick}>Salvar</Button>)
		expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument()
		await user.click(screen.getByRole("button", { name: "Salvar" }))
		expect(onClick).toHaveBeenCalledTimes(1)
	})

	it("respeita disabled", () => {
		render(<Button disabled>Off</Button>)
		expect(screen.getByRole("button", { name: "Off" })).toBeDisabled()
	})
})
