import { z } from "zod"

/** Validação do formulário de cadastro (preço como texto no input). */
export const productCreateFormSchema = z.object({
	name: z.string().trim().min(1, "Informe o nome.").max(200),
	description: z.string().trim().min(1, "Informe a descrição.").max(2000),
	price: z
		.string()
		.trim()
		.min(1, "Informe o preço.")
		.transform((s) => {
			const raw = String(s).trim()
			const noThousands = raw.includes(",") ? raw.replace(/\./g, "") : raw
			const normalized = noThousands.replace(",", ".")
			return Number(normalized)
		})
		.refine((n) => Number.isFinite(n) && n > 0, "Preço inválido."),
	active: z.boolean(),
})

export type ProductCreateFormValues = z.input<typeof productCreateFormSchema>
export type ProductCreateFormParsed = z.output<typeof productCreateFormSchema>

/** Corpo JSON do POST /api/products (preço numérico). */
export const createProductApiBodySchema = z.object({
	name: z.string().trim().min(1).max(200),
	description: z.string().trim().min(1).max(2000),
	price: z.number().finite().positive(),
	active: z.boolean().optional().default(true),
})

export type CreateProductApiBody = z.infer<typeof createProductApiBodySchema>
