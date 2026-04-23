"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { Controller, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
	type ProductCreateFormParsed,
	type ProductCreateFormValues,
	productCreateFormSchema,
} from "@/features/dashboard/domain/productCreate.schema"
import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { formatPriceInputFromNumber } from "@/features/dashboard/formatters/productFormatters"
import { useCreateProduct } from "@/features/dashboard/hooks/useCreateProduct"
import { useUpdateProduct } from "@/features/dashboard/hooks/useUpdateProduct"

export type ProductFormDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	/** Quando definido, o diálogo opera em modo edição. */
	editingProduct?: ProductRow | null
	onCreated?: () => void
	onUpdated?: () => void
}

const emptyDefaults: ProductCreateFormValues = {
	name: "",
	description: "",
	price: "",
	active: true,
}

export function ProductFormDialog({
	open,
	onOpenChange,
	editingProduct,
	onCreated,
	onUpdated,
}: ProductFormDialogProps) {
	const createProduct = useCreateProduct()
	const updateProduct = useUpdateProduct()
	const [formError, setFormError] = React.useState<string | null>(null)
	/** Garante o produto em edição no submit (evita closure defasada com async). */
	const editingRef = React.useRef(editingProduct)
	editingRef.current = editingProduct

	const isEdit = Boolean(editingProduct)
	const pending = createProduct.isPending || updateProduct.isPending

	const syncedValues = React.useMemo((): ProductCreateFormValues => {
		if (!open) {
			return emptyDefaults
		}
		if (editingProduct) {
			return {
				name: editingProduct.name,
				description: editingProduct.description,
				price: formatPriceInputFromNumber(editingProduct.price),
				active: editingProduct.active,
			}
		}
		return { ...emptyDefaults }
	}, [open, editingProduct])

	const {
		register,
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<ProductCreateFormValues, unknown, ProductCreateFormParsed>({
		resolver: zodResolver(productCreateFormSchema),
		defaultValues: emptyDefaults,
		values: syncedValues,
		resetOptions: { keepDirtyValues: false, keepErrors: false },
	})

	React.useEffect(() => {
		if (open) setFormError(null)
	}, [open])

	async function onSubmit(values: ProductCreateFormParsed) {
		setFormError(null)
		const editing = editingRef.current
		try {
			if (editing) {
				await updateProduct.mutateAsync({
					id: editing.id,
					body: {
						name: values.name,
						description: values.description,
						price: values.price,
						active: values.active,
					},
				})
				onUpdated?.()
			} else {
				await createProduct.mutateAsync({
					name: values.name,
					description: values.description,
					price: values.price,
					active: values.active,
				})
				onCreated?.()
			}
			onOpenChange(false)
		} catch (e) {
			setFormError(e instanceof Error ? e.message : "Erro ao salvar.")
		}
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="gap-6">
				<DialogHeader>
					<DialogTitle>{isEdit ? "Editar produto" : "Novo produto"}</DialogTitle>
					<DialogDescription>
						{isEdit
							? "Altere os dados do produto. A listagem será atualizada automaticamente."
							: "Preencha os dados para incluir no catálogo. A listagem será atualizada automaticamente."}
					</DialogDescription>
				</DialogHeader>
				<form
					className="grid gap-4"
					onSubmit={(e) => {
						void handleSubmit(onSubmit)(e)
					}}
				>
					<div className="grid gap-2">
						<Label htmlFor="product-name">Nome</Label>
						<Input id="product-name" autoComplete="off" {...register("name")} aria-invalid={!!errors.name} />
						{errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
					</div>
					<div className="grid gap-2">
						<Label htmlFor="product-description">Descrição</Label>
						<Input id="product-description" autoComplete="off" {...register("description")} aria-invalid={!!errors.description} />
						{errors.description ? (
							<p className="text-xs text-destructive">{errors.description.message}</p>
						) : null}
					</div>
					<div className="grid gap-2">
						<Label htmlFor="product-price">Preço (R$)</Label>
						<Input
							id="product-price"
							inputMode="decimal"
							placeholder="0,00"
							autoComplete="off"
							{...register("price")}
							aria-invalid={!!errors.price}
						/>
						{errors.price ? <p className="text-xs text-destructive">{errors.price.message as string}</p> : null}
					</div>
					<div className="flex items-center justify-between gap-4 rounded-lg border border-border/80 px-3 py-2">
						<div className="grid gap-0.5">
							<Label htmlFor="product-active" className="cursor-pointer">
								Produto ativo
							</Label>
							<p className="text-xs text-muted-foreground">Disponível na vitrine após salvar.</p>
						</div>
						<Controller
							name="active"
							control={control}
							render={({ field }) => (
								<Switch id="product-active" checked={field.value} onCheckedChange={field.onChange} />
							)}
						/>
					</div>
					{formError ? <p className="text-sm text-destructive">{formError}</p> : null}
					<DialogFooter className="gap-2 sm:gap-0">
						<Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={pending}>
							Cancelar
						</Button>
						<Button type="submit" disabled={pending} className="gap-2">
							{pending ? (
								<>
									<Loader2 className="size-4 shrink-0 animate-spin" />
									Salvando…
								</>
							) : isEdit ? (
								"Salvar alterações"
							) : (
								"Salvar produto"
							)}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
