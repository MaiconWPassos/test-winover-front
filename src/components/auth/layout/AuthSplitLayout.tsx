import * as React from "react"
import { cn } from "@/lib/utils"

const HERO_IMAGE =
	"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"

export interface AuthSplitLayoutProps {
	registerPanel: React.ReactNode
	loginPanel: React.ReactNode
	className?: string
}


export function AuthSplitLayout({
	registerPanel,
	loginPanel,
	className,
}: AuthSplitLayoutProps) {
	return (
		<div
			className={cn(
				"w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_-24px_rgba(15,15,15,0.18)] ring-1 ring-black/5",
				className,
			)}
		>
			<div className="grid min-h-[560px] md:grid-cols-2">
				<section className="flex flex-col bg-white px-8 py-10 md:px-10 md:py-12">
					{registerPanel}
				</section>

				<section
					className="relative flex min-h-[420px] flex-col items-center justify-center bg-neutral-900 px-6 py-10 md:min-h-0 md:px-10"
					style={{
						backgroundImage: `linear-gradient(to bottom,rgba(0,0,0,0.45),rgba(0,0,0,0.65)), url(${HERO_IMAGE})`,
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
				>
					<div className="pointer-events-none absolute inset-0 bg-black/20" aria-hidden />
					<div className="relative w-full max-w-sm">{loginPanel}</div>
					
				</section>
			</div>
		</div>
	)
}
