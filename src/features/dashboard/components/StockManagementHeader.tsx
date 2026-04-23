"use client"

import { Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export type StockManagementHeaderProps = {
	title: string
	subtitle: string
	searchValue: string
	onSearchChange: (value: string) => void
	searchPlaceholder?: string
	registerLabel?: string
	onRegister?: () => void
}

export function StockManagementHeader({
	title,
	subtitle,
	searchValue,
	onSearchChange,
	searchPlaceholder = "Buscar produtos…",
	registerLabel = "Registrar novo produto",
	onRegister,
}: StockManagementHeaderProps) {
	return (
		<div className="border-b border-border/80 bg-background/80 px-4 py-5 backdrop-blur-sm sm:px-6 sm:py-6 md:px-10">
			<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
				<div>
					<h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{title}</h1>
					<p className="mt-1 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>
				</div>
				<div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
					<div className="relative flex-1 lg:min-w-[240px] lg:max-w-sm">
						<Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							className="h-9 pl-9"
							placeholder={searchPlaceholder}
							value={searchValue}
							onChange={(e) => onSearchChange(e.target.value)}
							aria-label="Buscar produtos"
						/>
					</div>
					<Button
						type="button"
						className="h-9 shrink-0 gap-1.5"
						onClick={() => {
							onRegister?.()
						}}
					>
						<Plus className="size-4" />
						{registerLabel}
					</Button>
				</div>
			</div>
		</div>
	)
}
