import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

describe("Table", () => {
	it("renderiza linhas e células", () => {
		render(
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Coluna</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					<TableRow>
						<TableCell>Valor</TableCell>
					</TableRow>
				</TableBody>
			</Table>,
		)
		expect(screen.getByRole("columnheader", { name: "Coluna" })).toBeInTheDocument()
		expect(screen.getByRole("cell", { name: "Valor" })).toBeInTheDocument()
	})
})
