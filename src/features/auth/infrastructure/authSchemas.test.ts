import { describe, expect, it } from "vitest"

import { loginCompanySchema, registerCompanySchema } from "@/features/auth/infrastructure/authSchemas"

describe("loginCompanySchema", () => {
	it("aceita credenciais válidas", () => {
		const r = loginCompanySchema.safeParse({
			email: "a@b.com",
			password: "secret123",
		})
		expect(r.success).toBe(true)
	})

	it("rejeita e-mail inválido", () => {
		const r = loginCompanySchema.safeParse({
			email: "invalid",
			password: "x",
		})
		expect(r.success).toBe(false)
	})
})

describe("registerCompanySchema", () => {
	it("normaliza CNPJ para dígitos", () => {
		const r = registerCompanySchema.safeParse({
			name: "ACME",
			email: "acme@test.com",
			cnpj: "11.222.333/0001-81",
			password: "12345678",
		})
		expect(r.success).toBe(true)
		if (r.success) expect(r.data.cnpj).toBe("11222333000181")
	})
})
