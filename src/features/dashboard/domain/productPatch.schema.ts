import { z } from "zod"

/** PATCH /api/products/:id — ativo só (switch) ou campos completos (formulário de edição). */
export const patchProductBodySchema = z
	.object({
		name: z.string().trim().min(1).max(200).optional(),
		description: z.string().trim().min(1).max(2000).optional(),
		price: z.number().finite().positive().optional(),
		active: z.boolean().optional(),
	})
	.strict()
	.refine(
		(v) =>
			v.name !== undefined ||
			v.description !== undefined ||
			v.price !== undefined ||
			v.active !== undefined,
		{ message: "Informe ao menos um campo para atualizar." },
	)

export type PatchProductBody = z.infer<typeof patchProductBodySchema>
