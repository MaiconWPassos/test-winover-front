import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PriceRangeSlider } from "@/features/storefront/components/PriceRangeSlider"

describe("PriceRangeSlider", () => {
	it("chama onChange ao alterar slider mínimo", () => {
		const onChange = vi.fn()
		render(<PriceRangeSlider minBound={0} maxBound={1000} valueMin={100} valueMax={800} onChange={onChange} />)
		const sliders = screen.getAllByRole("slider")
		fireEvent.change(sliders[0]!, { target: { value: "200" } })
		expect(onChange).toHaveBeenCalled()
		const arg = onChange.mock.calls[0]![0] as { min: number; max: number }
		expect(arg.min).toBe(200)
		expect(arg.max).toBe(800)
	})
})
