import axios from "axios"
import type { AxiosError } from "axios"

/**
 * Cliente HTTP único (SRP). Base URL vazia = mesma origem em dev/prod.
 */
export const http = axios.create({
	baseURL: import.meta.env.PUBLIC_API_BASE_URL ?? "",
	headers: { "Content-Type": "application/json" },
	timeout: 30_000,
	withCredentials: true,
})

type ErrorBody = { error?: string }

export function getApiErrorMessage(error: unknown): string {
	if (error instanceof Error && error.message) return error.message
	const err = error as AxiosError<ErrorBody>
	const data = err.response?.data
	if (data && typeof data === "object" && typeof data.error === "string") {
		return data.error
	}
	if (err.message) return err.message
	return "Erro inesperado. Tente novamente."
}
