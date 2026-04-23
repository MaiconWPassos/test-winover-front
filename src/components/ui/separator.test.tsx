import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Separator } from "@/components/ui/separator"

describe("Separator", () => {
	it("renderiza elemento decorativo", () => {
		const { container } = render(<Separator />)
		const el = container.querySelector('[data-slot="separator"]')
		expect(el).toBeTruthy()
		expect(el).toHaveAttribute("data-orientation", "horizontal")
	})
})
