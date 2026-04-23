"use client"

import { cn } from "@/lib/utils"

export type PriceRangeSliderProps = {
	minBound: number
	maxBound: number
	valueMin: number
	valueMax: number
	onChange: (next: { min: number; max: number }) => void
	className?: string
}

/** Faixa de preço com dois controles nativos (min ≤ max). */
export function PriceRangeSlider({ minBound, maxBound, valueMin, valueMax, onChange, className }: PriceRangeSliderProps) {
	const safeMin = Math.min(valueMin, valueMax)
	const safeMax = Math.max(valueMin, valueMax)

	return (
		<div className={cn("grid gap-3", className)}>
			<div className="flex justify-between text-xs font-medium text-muted-foreground">
				<span>R$ {minBound.toLocaleString("pt-BR")}</span>
				<span>R$ {maxBound.toLocaleString("pt-BR")}+</span>
			</div>
			<div className="grid gap-2">
				<label className="text-xs text-muted-foreground">Mínimo</label>
				<input
					type="range"
					min={minBound}
					max={maxBound}
					value={Math.min(safeMin, safeMax)}
					onChange={(e) => {
						const next = Number(e.target.value)
						onChange({ min: Math.min(next, safeMax), max: safeMax })
					}}
					className={cn(
						"h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-teal-500",
						"[&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-teal-500 [&::-webkit-slider-thumb]:bg-background",
					)}
				/>
			</div>
			<div className="grid gap-2">
				<label className="text-xs text-muted-foreground">Máximo</label>
				<input
					type="range"
					min={minBound}
					max={maxBound}
					value={Math.max(safeMin, safeMax)}
					onChange={(e) => {
						const next = Number(e.target.value)
						onChange({ min: safeMin, max: Math.max(next, safeMin) })
					}}
					className={cn(
						"h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-teal-500",
						"[&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-teal-500 [&::-webkit-slider-thumb]:bg-background",
					)}
				/>
			</div>
			<p className="text-center text-xs font-medium tabular-nums text-foreground">
				R$ {safeMin.toLocaleString("pt-BR")} — R$ {safeMax.toLocaleString("pt-BR")}
			</p>
		</div>
	)
}
