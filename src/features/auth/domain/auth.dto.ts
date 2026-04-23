/** DTOs estáveis (domínio) — sem dependência de HTTP. */

export interface RegisterCompanyPayload {
	name: string
	email: string
	cnpj: string
	password: string
}

export interface LoginCompanyPayload {
	email: string
	password: string
}

export interface CompanyPublic {
	id: number
	name: string
	email: string
	cnpj: string
}

export interface AuthSuccessResponse {
	ok: true
	company: CompanyPublic
}

export interface AuthErrorResponse {
	ok: false
	error: string
	code?: string
}
