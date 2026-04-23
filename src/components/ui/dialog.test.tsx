import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

describe("Dialog", () => {
	it("exibe conteúdo quando aberto", () => {
		render(
			<Dialog open>
				<DialogContent showClose={false}>
					<DialogHeader>
						<DialogTitle>Confirmação</DialogTitle>
						<DialogDescription>Texto auxiliar.</DialogDescription>
					</DialogHeader>
				</DialogContent>
			</Dialog>,
		)
		expect(screen.getByRole("dialog", { name: "Confirmação" })).toBeInTheDocument()
		expect(screen.getByText("Texto auxiliar.")).toBeInTheDocument()
	})
})
