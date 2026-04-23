"use client"

import { cn } from "@/lib/utils"

export function StorefrontHero({ className }: { className?: string }) {
	return (
		<section className={cn("border-b border-border/60 bg-gradient-to-b from-muted/30 to-background", className)}>
			<div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
				<h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Excelência curada</h1>
			</div>
		</section>
	)
}
