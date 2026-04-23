"use client"

import { CircleHelp, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { LOGOUT_NAVIGATION_HREF } from "@/features/dashboard/infrastructure/authSession"
import {
	getStockAdminNavItems,
	stockNavItemActiveClass,
	stockNavItemClass,
} from "@/features/dashboard/navigation/stockAdminNav"
import { cn } from "@/lib/utils"

export type AdminDashboardSidebarPanelProps = {
	companyName: string
	onLogout?: () => Promise<void>
	onAddProduct?: () => void
	/** Fecha drawer mobile após navegação / ação. */
	onNavigate?: () => void
	className?: string
}

/**
 * Conteúdo da sidebar (reutilizado no desktop e no drawer mobile).
 */
export function AdminDashboardSidebarPanel({
	companyName,
	onLogout,
	onAddProduct,
	onNavigate,
	className,
}: AdminDashboardSidebarPanelProps) {
	const navItems = getStockAdminNavItems()

	const sairClass =
		"block w-full px-1 text-left text-xs text-muted-foreground hover:text-sidebar-foreground"

	async function handleCustomLogout() {
		await onLogout?.()
		onNavigate?.()
	}

	return (
		<div className={cn("flex h-full min-h-0 w-64 flex-col bg-sidebar px-4 py-6 text-sidebar-foreground", className)}>
			<div className="px-1">
				<p className="text-base font-semibold tracking-tight">Portal do Fornecedor</p>
				<p className="mt-0.5 text-xs text-muted-foreground">{companyName}</p>
			</div>
			<nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto">
				{navItems.map((item) => {
					const Icon = item.icon
					const className = cn(
						stockNavItemClass,
						item.active && stockNavItemActiveClass,
						item.muted && "opacity-60",
						item.disabled && "cursor-not-allowed opacity-50",
					)

					if (item.disabled || !item.href) {
						return (
							<span key={item.id} className={className}>
								<Icon className="size-4 shrink-0" />
								{item.label}
							</span>
						)
					}

					return (
						<a
							key={item.id}
							href={item.href}
							className={className}
							onClick={() => {
								onNavigate?.()
							}}
						>
							<Icon className="size-4 shrink-0" />
							{item.label}
						</a>
					)
				})}
			</nav>
			<div className="mt-auto flex flex-col gap-3 pt-6">
				<Button
					type="button"
					className="w-full gap-1.5"
					size="default"
					onClick={() => {
						onAddProduct?.()
						onNavigate?.()
					}}
				>
					<Plus className="size-4" />
					Adicionar produto
				</Button>
				<button
					type="button"
					className="flex items-center gap-2 px-1 text-left text-xs text-muted-foreground underline-offset-4 hover:text-sidebar-foreground hover:underline"
					onClick={() => onNavigate?.()}
				>
					<CircleHelp className="size-3.5 shrink-0" />
					Central de ajuda
				</button>
				<Separator className="bg-sidebar-border" />
				{onLogout ? (
					<button type="button" onClick={() => void handleCustomLogout()} className={sairClass}>
						Sair
					</button>
				) : (
					<a
						href={LOGOUT_NAVIGATION_HREF}
						className={sairClass}
						onClick={() => {
							onNavigate?.()
						}}
					>
						Sair
					</a>
				)}
			</div>
		</div>
	)
}

export type AdminDashboardSidebarProps = Omit<AdminDashboardSidebarPanelProps, "onNavigate" | "className">

/** Sidebar fixa apenas em telas `lg` e acima. */
export function AdminDashboardSidebar(props: AdminDashboardSidebarProps) {
	return (
		<aside className="hidden w-64 shrink-0 border-r border-sidebar-border lg:flex">
			<AdminDashboardSidebarPanel {...props} />
		</aside>
	)
}
