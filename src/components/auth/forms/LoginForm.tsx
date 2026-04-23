import * as React from "react"
import { KeyRound, Lock, User } from "lucide-react"
import { useShallow } from "zustand/react/shallow"

import { Button } from "@/components/ui/button"
import { InputField } from "@/components/auth/ui/InputField"
import { loginFormSchema } from "@/features/auth/infrastructure/authFormSchemas"
import { useAuthStore } from "@/features/auth/store/authStore"

const LOGIN_ACTION = "/api/auth/login"

/** Mensagens para query `e` após redirect do servidor (sem dados sensíveis na URL). */
function messageForLoginQuery(e: string | null): string | null {
	if (e === "1") return "Credenciais inválidas. Verifique e-mail e senha."
	if (e === "v") return "Dados inválidos. Confira os campos."
	if (e === "c") return "Sessão indisponível no servidor. Verifique AUTH_SECRET (mín. 32 caracteres)."
	return null
}

export function LoginForm() {
	const { loginError } = useAuthStore(
		useShallow((s) => ({
			loginError: s.loginError,
		})),
	)

	const [fieldErrors, setFieldErrors] = React.useState<{ email?: string; password?: string }>({})
	const [urlError, setUrlError] = React.useState<string | null>(null)

	React.useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		const e = params.get("e")
		const msg = messageForLoginQuery(e)
		if (msg) setUrlError(msg)
		if (e) {
			const url = new URL(window.location.href)
			url.searchParams.delete("e")
			const next = `${url.pathname}${url.search}${url.hash}`
			window.history.replaceState({}, "", next || url.pathname)
		}
	}, [])

	const bannerError = urlError ?? loginError

	const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
		setFieldErrors({})
		const fd = new FormData(ev.currentTarget)
		const data = {
			email: String(fd.get("email") ?? "").trim(),
			password: String(fd.get("password") ?? ""),
		}
		const parsed = loginFormSchema.safeParse(data)
		if (!parsed.success) {
			ev.preventDefault()
			const flat = parsed.error.flatten().fieldErrors
			setFieldErrors({
				email: flat.email?.[0],
				password: flat.password?.[0],
			})
			return
		}
		/** Navegação documento completa: o browser aplica `Set-Cookie` do 302 antes do GET em `/dashboard`. */
	}

	return (
		<div className="rounded-2xl border border-white/25 bg-white/10 p-8 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl md:p-9">
			<div className="mb-6 flex justify-center">
				<span className="flex size-11 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40">
					<Lock className="size-5" aria-hidden />
				</span>
			</div>

			<h2 className="text-center text-xl font-semibold tracking-tight text-white md:text-2xl">
				Login do fornecedor
			</h2>
			<p className="mt-1 text-center text-sm text-white/70">Bem-vindo de volta ao seu painel.</p>

			{bannerError ? (
				<p
					className="mt-4 rounded-lg border border-red-300/40 bg-red-950/40 px-3 py-2 text-center text-xs text-red-100"
					role="alert"
				>
					{bannerError}
				</p>
			) : null}

			<form
				method="post"
				action={LOGIN_ACTION}
				encType="application/x-www-form-urlencoded"
				className="mt-8 flex flex-col gap-4"
				noValidate
				onSubmit={onSubmit}
			>
				<InputField
					id="login-email"
					name="email"
					type="email"
					label="E-mail"
					labelClassName="text-white/85"
					autoComplete="email"
					placeholder="seu.email@empresa.com"
					startIcon={<User strokeWidth={1.75} className="text-white/60" />}
					aria-invalid={Boolean(fieldErrors.email)}
					className="h-10 border-white/25 bg-white/10 text-white placeholder:text-white/45 focus-visible:border-white/40 focus-visible:ring-white/25"
				/>
				{fieldErrors.email ? (
					<p className="-mt-2 text-xs text-red-200" role="alert">
						{fieldErrors.email}
					</p>
				) : null}
				<InputField
					id="login-password"
					name="password"
					type="password"
					label="Senha"
					labelClassName="text-white/85"
					autoComplete="current-password"
					placeholder="••••••••"
					startIcon={<KeyRound strokeWidth={1.75} className="text-white/60" />}
					aria-invalid={Boolean(fieldErrors.password)}
					labelExtra={
						<a
							href="#recuperar"
							className="text-[0.7rem] font-medium text-amber-300 underline-offset-2 hover:text-amber-200 hover:underline"
						>
							Esqueceu?
						</a>
					}
					className="h-10 border-white/25 bg-white/10 text-white placeholder:text-white/45 focus-visible:border-white/40 focus-visible:ring-white/25"
				/>
				{fieldErrors.password ? (
					<p className="-mt-2 text-xs text-red-200" role="alert">
						{fieldErrors.password}
					</p>
				) : null}

				<Button
					type="submit"
					className="mt-1 h-11 w-full rounded-xl border-0 bg-white text-sm font-semibold text-neutral-900 shadow-sm hover:bg-white/90"
				>
					Acesso seguro
				</Button>
			</form>
		</div>
	)
}
