import * as React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { StorefrontHeader } from "@/features/storefront/components/StorefrontHeader"

function Harness({ onSearchChange }: { onSearchChange: (value: string) => void }) {
	const [searchValue, setSearchValue] = React.useState("")
	return (
		<StorefrontHeader
			searchValue={searchValue}
			onSearchChange={(v) => {
				setSearchValue(v)
				onSearchChange(v)
			}}
		/>
	)
}

describe("StorefrontHeader", () => {
	it("link Entrar aponta para /auth", () => {
		render(<StorefrontHeader searchValue="" onSearchChange={() => {}} />)
		const links = screen.getAllByRole("link", { name: /entrar/i })
		for (const a of links) {
			expect(a).toHaveAttribute("href", "/auth")
		}
	})

	it("propaga digitação na busca", async () => {
		const user = userEvent.setup()
		const onSearchChange = vi.fn()
		render(<Harness onSearchChange={onSearchChange} />)
		await user.type(screen.getByPlaceholderText(/buscar produtos/i), "luxo")
		expect(onSearchChange).toHaveBeenCalled()
		expect(onSearchChange.mock.calls.at(-1)?.[0]).toBe("luxo")
	})
})
