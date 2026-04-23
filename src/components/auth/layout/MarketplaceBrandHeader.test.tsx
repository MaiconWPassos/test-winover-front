import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MarketplaceBrandHeader } from "@/components/auth/layout/MarketplaceBrandHeader"

describe("MarketplaceBrandHeader", () => {
	it("exibe marca Winover", () => {
		render(<MarketplaceBrandHeader />)
		expect(screen.getByText("Winover")).toBeInTheDocument()
		expect(screen.getByText("Ecossistema de parceiros")).toBeInTheDocument()
	})
})
