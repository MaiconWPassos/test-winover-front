import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

describe("Card", () => {
	it("compõe slots de cabeçalho e conteúdo", () => {
		render(
			<Card>
				<CardHeader>
					<CardTitle>Título</CardTitle>
					<CardDescription>Descrição</CardDescription>
				</CardHeader>
				<CardContent>Conteúdo principal</CardContent>
				<CardFooter>Rodapé</CardFooter>
			</Card>,
		)
		expect(screen.getByText("Título")).toBeInTheDocument()
		expect(screen.getByText("Descrição")).toBeInTheDocument()
		expect(screen.getByText("Conteúdo principal")).toBeInTheDocument()
		expect(screen.getByText("Rodapé")).toBeInTheDocument()
	})
})
