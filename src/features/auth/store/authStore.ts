import { create } from "zustand"
import type { CompanyPublic, RegisterCompanyPayload } from "@/features/auth/domain/auth.dto"
import { redirectToDashboardAfterAuth } from "@/features/auth/application/redirectAfterAuth"
import { companyAuthApi } from "@/features/auth/infrastructure/companyAuth.api"
import { getApiErrorMessage } from "@/lib/http/axiosClient"

export type AuthFlow = "idle" | "register" | "login"

type AuthStore = {
	active: AuthFlow
	registerError: string | null
	loginError: string | null
	company: CompanyPublic | null

	submitRegister: (payload: RegisterCompanyPayload) => Promise<void>
	resetErrors: () => void
}


export const selectAuthBusy = (s: AuthStore) => s.active !== "idle"

export const useAuthStore = create<AuthStore>((set) => ({
	active: "idle",
	registerError: null,
	loginError: null,
	company: null,

	submitRegister: async (payload) => {
		set({ active: "register", registerError: null })
		try {
			const res = await companyAuthApi.register(payload)
			set({ company: res.company })
			redirectToDashboardAfterAuth()
		} catch (e) {
			set({ registerError: getApiErrorMessage(e) })
		} finally {
			set({ active: "idle" })
		}
	},

	resetErrors: () => set({ registerError: null, loginError: null }),
}))
