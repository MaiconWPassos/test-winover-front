import * as React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export interface InputFieldProps
	extends Omit<React.ComponentProps<typeof Input>, "id"> {
	id: string
	label: string
	labelExtra?: React.ReactNode
	labelClassName?: string
	startIcon?: React.ReactNode
	wrapperClassName?: string
}

/**
 * Campo de formulário reutilizável (SRP: apenas label + input + adornos visuais).
 */
const InputFieldInner = React.forwardRef<HTMLInputElement, InputFieldProps>(
	function InputField(
		{
			id,
			label,
			labelExtra,
			labelClassName,
			startIcon,
			className,
			wrapperClassName,
			...inputProps
		},
		ref,
	) {
		return (
			<div className={cn("space-y-2", wrapperClassName)}>
				<div className="flex items-center justify-between gap-2">
					<Label htmlFor={id} className={cn("text-neutral-700", labelClassName)}>
						{label}
					</Label>
					{labelExtra}
				</div>
				<div className="relative">
					{startIcon ? (
						<span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-neutral-400 [&_svg]:size-4">
							{startIcon}
						</span>
					) : null}
					<Input
						ref={ref}
						id={id}
						className={cn(startIcon && "pl-9", className)}
						{...inputProps}
					/>
				</div>
			</div>
		)
	},
)

export const InputField = InputFieldInner
