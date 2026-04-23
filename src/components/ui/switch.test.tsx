import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Switch } from "@/components/ui/switch"

describe("Switch", () => {
	it("alterna estado ao clicar", async () => {
		const user = userEvent.setup()
		const onCheckedChange = vi.fn()
		render(<Switch checked={false} onCheckedChange={onCheckedChange} aria-label="Ativo" />)
		await user.click(screen.getByRole("switch", { name: "Ativo" }))
		expect(onCheckedChange).toHaveBeenCalledWith(true)
	})
})
