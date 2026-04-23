import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

describe("Tabs", () => {
	it("alterna painéis", async () => {
		const user = userEvent.setup()
		render(
			<Tabs defaultValue="a">
				<TabsList>
					<TabsTrigger value="a">Aba A</TabsTrigger>
					<TabsTrigger value="b">Aba B</TabsTrigger>
				</TabsList>
				<TabsContent value="a">Conteúdo A</TabsContent>
				<TabsContent value="b">Conteúdo B</TabsContent>
			</Tabs>,
		)
		expect(screen.getByText("Conteúdo A")).toBeVisible()
		await user.click(screen.getByRole("tab", { name: "Aba B" }))
		expect(screen.getByText("Conteúdo B")).toBeVisible()
	})
})
