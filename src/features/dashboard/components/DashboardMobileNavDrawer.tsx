"use client"

import * as React from "react"

import { AdminDashboardSidebarPanel } from "@/features/dashboard/components/AdminDashboardSidebar"
import type { AdminDashboardSidebarPanelProps } from "@/features/dashboard/components/AdminDashboardSidebar"
import { cn } from "@/lib/utils"

export type DashboardMobileNavDrawerProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
} & Omit<AdminDashboardSidebarPanelProps, "onNavigate" | "className">

export function DashboardMobileNavDrawer({
	open,
	onOpenChange,
	...panelProps
}: DashboardMobileNavDrawerProps) {
	React.useEffect(() => {
		if (!open) return
		const prev = document.body.style.overflow
		document.body.style.overflow = "hidden"
		return () => {
			document.body.style.overflow = prev
		}
	}, [open])

	React.useEffect(() => {
		if (!open) return
		function onKey(e: KeyboardEvent) {
			if (e.key === "Escape") onOpenChange(false)
		}
		window.addEventListener("keydown", onKey)
		return () => window.removeEventListener("keydown", onKey)
	}, [open, onOpenChange])

	return (
		<div
			className={cn(
				"fixed inset-0 z-50 lg:hidden",
				open ? "pointer-events-auto" : "pointer-events-none",
			)}
			aria-hidden={!open}
		>
			<button
				type="button"
				className={cn(
					"absolute inset-0 bg-black/50 transition-opacity duration-200",
					open ? "opacity-100" : "opacity-0",
				)}
				aria-label="Fechar menu"
				tabIndex={open ? 0 : -1}
				onClick={() => onOpenChange(false)}
			/>
			<div
				className={cn(
					"absolute inset-y-0 left-0 flex w-64 max-w-[min(100vw,20rem)] border-r border-sidebar-border bg-sidebar shadow-xl transition-transform duration-200 ease-out",
					open ? "translate-x-0" : "-translate-x-full",
				)}
				role="dialog"
				aria-modal="true"
				aria-label="Menu de navegação"
			>
				<AdminDashboardSidebarPanel
					{...panelProps}
					className="h-full w-full border-0"
					onNavigate={() => onOpenChange(false)}
				/>
			</div>
		</div>
	)
}
