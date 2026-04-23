import { z } from "zod"



const cnpjDigits = z
	.string()
	.trim()
	.transform((s) => s.replace(/\D/g, ""))
	.refine((s) => s.length === 14, "CNPJ deve ter 14 dígitos.")

export const registerCompanySchema = z.object({
	name: z.string().trim().min(2, "Nome inválido."),
	email: z.string().trim().email("E-mail inválido."),
	cnpj: cnpjDigits,
	password: z.string().min(8, "Senha deve ter pelo menos 8 caracteres."),
})

export const loginCompanySchema = z.object({
	email: z.string().trim().email("E-mail inválido."),
	password: z.string().min(1, "Informe a senha."),
})
