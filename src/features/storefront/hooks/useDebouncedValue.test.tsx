import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { useDebouncedValue } from "@/features/storefront/hooks/useDebouncedValue"

function Probe({ value, delay }: { value: string; delay: number }) {
	const d = useDebouncedValue(value, delay)
	return <span data-testid="out">{d}</span>
}

describe("useDebouncedValue", () => {
	it("atrasia atualização do valor", () => {
		vi.useFakeTimers()
		const { rerender } = render(<Probe value="a" delay={500} />)
		expect(screen.getByTestId("out").textContent).toBe("a")
		rerender(<Probe value="b" delay={500} />)
		expect(screen.getByTestId("out").textContent).toBe("a")
		act(() => {
			vi.advanceTimersByTime(500)
		})
		expect(screen.getByTestId("out").textContent).toBe("b")
		vi.useRealTimers()
	})
})
