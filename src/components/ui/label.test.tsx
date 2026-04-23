import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

describe("Label", () => {
	it("associa ao controle via htmlFor", () => {
		render(
			<>
				<Label htmlFor="campo-x">Nome</Label>
				<Input id="campo-x" />
			</>,
		)
		expect(screen.getByText("Nome")).toBeInTheDocument()
		expect(screen.getByLabelText("Nome")).toBeInTheDocument()
	})
})
