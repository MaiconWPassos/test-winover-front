import { z } from "zod"
import { loginCompanySchema, registerCompanySchema } from "@/features/auth/infrastructure/authSchemas"

export const loginFormSchema = loginCompanySchema

export const registerFormSchema = registerCompanySchema.extend({
	terms: z.boolean().refine((value) => value, "Aceite os Termos de Serviço."),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>
export type RegisterFormValues = z.infer<typeof registerFormSchema>
