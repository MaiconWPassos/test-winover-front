import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

describe("DropdownMenu", () => {
	it("abre menu e dispara item", async () => {
		const user = userEvent.setup()
		const onSelect = vi.fn()
		render(
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button type="button">Abrir</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent>
					<DropdownMenuItem onSelect={onSelect}>Opção 1</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>,
		)
		await user.click(screen.getByRole("button", { name: "Abrir" }))
		expect(await screen.findByRole("menuitem", { name: "Opção 1" })).toBeInTheDocument()
		await user.click(screen.getByRole("menuitem", { name: "Opção 1" }))
		expect(onSelect).toHaveBeenCalled()
	})
})
