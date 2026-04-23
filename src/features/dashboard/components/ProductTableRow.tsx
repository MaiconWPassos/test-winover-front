"use client"

import { MoreVertical } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import { TableCell, TableRow } from "@/components/ui/table"
import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { formatDisplaySku, formatProductPrice } from "@/features/dashboard/formatters/productFormatters"

export type ProductTableRowProps = {
	product: ProductRow
	onActiveChange: (id: number, active: boolean) => void
	onEdit?: (product: ProductRow) => void
	isMutating: boolean
}

export function ProductTableRow({ product, onActiveChange, onEdit, isMutating }: ProductTableRowProps) {
	const initial = product.name.slice(0, 1).toUpperCase()

	return (
		<TableRow>
			<TableCell className="pl-6">
				<div className="flex items-center gap-3">
					<div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">
						{initial}
					</div>
					<div className="min-w-0">
						<p className="truncate font-medium text-foreground">{product.name}</p>
						<p className="truncate text-xs text-muted-foreground">{product.description}</p>
					</div>
				</div>
			</TableCell>
			<TableCell className="font-mono text-xs text-muted-foreground">
				{formatDisplaySku(product.id)}
			</TableCell>
			<TableCell className="text-right font-medium tabular-nums">
				{formatProductPrice(product.price)}
			</TableCell>
			<TableCell>
				<Switch
					checked={product.active}
					disabled={isMutating}
					onCheckedChange={(checked) => onActiveChange(product.id, checked)}
					aria-label={`Ativo: ${product.name}`}
				/>
			</TableCell>
			<TableCell className="pr-6 text-right">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" size="icon-sm" aria-label="Ações">
							<MoreVertical className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem
							onSelect={() => {
								onEdit?.(product)
							}}
							disabled={!onEdit}
						>
							Editar
						</DropdownMenuItem>
						<DropdownMenuItem disabled>Duplicar</DropdownMenuItem>
						<DropdownMenuItem disabled>Excluir</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</TableCell>
		</TableRow>
	)
}
