import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

describe("Tooltip", () => {
	it("mostra conteúdo quando aberto", () => {
		render(
			<TooltipProvider delayDuration={0}>
				<Tooltip open>
					<TooltipTrigger asChild>
						<Button type="button">Info</Button>
					</TooltipTrigger>
					<TooltipContent>Dica útil</TooltipContent>
				</Tooltip>
			</TooltipProvider>,
		)
		expect(screen.getByRole("tooltip", { name: /dica útil/i })).toBeInTheDocument()
	})
})
