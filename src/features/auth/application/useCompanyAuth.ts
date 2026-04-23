import * as React from "react"
import { companyAuthApi } from "@/features/auth/infrastructure/companyAuth.api"
import { mapLoginFormData, mapRegisterFormData } from "@/features/auth/application/mapRegisterFormData"
import { getApiErrorMessage } from "@/lib/http/axiosClient"

export type AuthSubmitKind = "idle" | "register" | "login"


export function useCompanyAuth() {
	const [active, setActive] = React.useState<AuthSubmitKind>("idle")
	const [registerError, setRegisterError] = React.useState<string | null>(null)
	const [loginError, setLoginError] = React.useState<string | null>(null)

	const busy = active !== "idle"

	const submitRegister = React.useCallback(async (fd: FormData) => {
		setActive("register")
		setRegisterError(null)
		try {
			const payload = mapRegisterFormData(fd)
			await companyAuthApi.register(payload)
		} catch (e) {
			setRegisterError(getApiErrorMessage(e))
			throw e
		} finally {
			setActive("idle")
		}
	}, [])

	const submitLogin = React.useCallback(async (fd: FormData) => {
		setActive("login")
		setLoginError(null)
		try {
			const payload = mapLoginFormData(fd)
			await companyAuthApi.login(payload)
		} catch (e) {
			setLoginError(getApiErrorMessage(e))
			throw e
		} finally {
			setActive("idle")
		}
	}, [])

	return {
		active,
		busy,
		registerError,
		loginError,
		submitRegister,
		submitLogin,
	}
}
