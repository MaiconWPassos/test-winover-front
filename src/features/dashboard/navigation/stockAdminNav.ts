import type { LucideIcon } from "lucide-react"
import { BarChart3, LayoutDashboard, Package, Settings, ShoppingCart } from "lucide-react"

export type StockNavItem = {
	id: string
	label: string
	href: string | null
	icon: LucideIcon
	/** Item só visual, sem navegação */
	disabled?: boolean
	/** Destaque de rota ativa */
	active?: boolean
	/** Estilo secundário (ex.: painel ainda não implementado) */
	muted?: boolean
}

/**
 * Configuração declarativa do menu lateral (OCP: novos itens sem alterar o componente de render).
 */
export function getStockAdminNavItems(): StockNavItem[] {
	return [
		{
			id: "painel",
			label: "Painel",
			href: "/dashboard",
			icon: LayoutDashboard,
			muted: true,
		},
		{
			id: "estoque",
			label: "Estoque",
			href: "/dashboard",
			icon: Package,
			active: true,
		},
		{
			id: "pedidos",
			label: "Pedidos",
			href: null,
			icon: ShoppingCart,
			disabled: true,
		},
		{
			id: "analises",
			label: "Análises",
			href: null,
			icon: BarChart3,
			disabled: true,
		},
		{
			id: "config",
			label: "Configurações",
			href: null,
			icon: Settings,
			disabled: true,
		},
	]
}

export const stockNavItemClass =
	"flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"

export const stockNavItemActiveClass =
	"bg-sidebar-accent text-sidebar-accent-foreground shadow-sm ring-1 ring-sidebar-border"
