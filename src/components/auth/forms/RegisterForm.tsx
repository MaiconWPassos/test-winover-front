import * as React from "react"
import { Loader2 } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useShallow } from "zustand/react/shallow"
import { Button } from "@/components/ui/button"
import { MarketplaceBrandHeader } from "@/components/auth/layout/MarketplaceBrandHeader"
import { InputField } from "@/components/auth/ui/InputField"
import {
	registerFormSchema,
	type RegisterFormValues,
} from "@/features/auth/infrastructure/authFormSchemas"
import { selectAuthBusy, useAuthStore } from "@/features/auth/store/authStore"

/**
 * Cadastro — estado e ações via Zustand (UI desacoplada da implementação HTTP).
 */
export function RegisterForm() {
	const formatCnpj = (value: string) => {
		const digits = value.replace(/\D/g, "").slice(0, 14)
		const p1 = digits.slice(0, 2)
		const p2 = digits.slice(2, 5)
		const p3 = digits.slice(5, 8)
		const p4 = digits.slice(8, 12)
		const p5 = digits.slice(12, 14)

		let masked = p1
		if (p2) masked += `.${p2}`
		if (p3) masked += `.${p3}`
		if (p4) masked += `/${p4}`
		if (p5) masked += `-${p5}`
		return masked
	}

	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors },
	} = useForm<RegisterFormValues>({
		resolver: zodResolver(registerFormSchema),
		defaultValues: {
			name: "",
			email: "",
			cnpj: "",
			password: "",
			terms: false,
		},
	})

	const handleCnpjInput = (e: React.FormEvent<HTMLInputElement>) => {
		const input = e.currentTarget
		const masked = formatCnpj(input.value)
		input.value = masked
		setValue("cnpj", masked, { shouldDirty: true, shouldValidate: true })
	}

	const { active, registerError, submitRegister } = useAuthStore(
		useShallow((s) => ({
			active: s.active,
			registerError: s.registerError,
			submitRegister: s.submitRegister,
		})),
	)

	const busy = useAuthStore(selectAuthBusy)
	const isSubmitting = active === "register"
	const disabled = busy

	const handleRegisterSubmit = async (data: RegisterFormValues) => {
		const { terms: _terms, ...payload } = data
		await submitRegister(payload)
	}

	return (
		<form
			method="post"
			className="flex h-full flex-col"
			noValidate
			onSubmit={(e) => {
				e.preventDefault()
				void handleSubmit(handleRegisterSubmit)(e)
			}}
		>
			<MarketplaceBrandHeader />

			<h2 className="mb-2 text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl">
				Registre-se como fornecedor
			</h2>
			<p className="mb-8 text-sm leading-relaxed text-neutral-600">
				Junte-se ao nosso marketplace premium e alcance compradores selecionados com suporte
				dedicado à sua operação.
			</p>

			{registerError ? (
				<p
					className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
					role="alert"
				>
					{registerError}
				</p>
			) : null}

			<div className="flex flex-1 flex-col gap-4">
				<InputField
					id="company-name"
					label="Nome da empresa"
					autoComplete="organization"
					placeholder="Ex.: Distribuidora Horizonte Ltda."
					disabled={disabled}
					aria-invalid={Boolean(errors.name)}
					className="h-10 border-neutral-200 bg-white"
					{...register("name")}
				/>
				{errors.name ? <p className="-mt-2 text-xs text-red-700">{errors.name.message}</p> : null}
				<InputField
					id="register-email"
					type="email"
					label="E-mail comercial"
					autoComplete="email"
					placeholder="contato@suaempresa.com"
					disabled={disabled}
					aria-invalid={Boolean(errors.email)}
					className="h-10 border-neutral-200 bg-white"
					{...register("email")}
				/>
				{errors.email ? <p className="-mt-2 text-xs text-red-700">{errors.email.message}</p> : null}
				<div className="grid gap-4 sm:grid-cols-2">
					<InputField
						id="company-cnpj"
						label="CNPJ"
						inputMode="numeric"
						maxLength={18}
						placeholder="00.000.000/0000-00"
						onInput={handleCnpjInput}
						disabled={disabled}
						aria-invalid={Boolean(errors.cnpj)}
						className="h-10 border-neutral-200 bg-white"
						{...register("cnpj")}
					/>
					<InputField
						id="register-password"
						type="password"
						label="Senha"
						autoComplete="new-password"
						placeholder="••••••••"
						disabled={disabled}
						aria-invalid={Boolean(errors.password)}
						className="h-10 border-neutral-200 bg-white"
						{...register("password")}
					/>
				</div>
				{errors.cnpj ? <p className="-mt-2 text-xs text-red-700">{errors.cnpj.message}</p> : null}
				{errors.password ? (
					<p className="-mt-2 text-xs text-red-700">{errors.password.message}</p>
				) : null}

				<label
					className={`flex items-start gap-3 pt-1 text-xs leading-relaxed text-neutral-600 ${disabled ? "pointer-events-none opacity-60" : "cursor-pointer"}`}
				>
					<input
						type="checkbox"
						disabled={disabled}
						className="mt-0.5 size-4 shrink-0 rounded border-neutral-300 accent-neutral-900"
						{...register("terms")}
					/>
					<span>
						Concordo com os{" "}
						<a href="#termos" className="font-medium text-neutral-900 underline underline-offset-2">
							Termos de Serviço
						</a>{" "}
						e a{" "}
						<a
							href="#privacidade"
							className="font-medium text-neutral-900 underline underline-offset-2"
						>
							Política de Privacidade
						</a>
						.
					</span>
				</label>
				{errors.terms ? <p className="-mt-2 text-xs text-red-700">{errors.terms.message}</p> : null}

				<Button
					type="submit"
					disabled={disabled}
					className="mt-2 h-11 w-full rounded-xl bg-neutral-900 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-60"
				>
					{isSubmitting ? (
						<>
							<Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
							Enviando…
						</>
					) : (
						"Solicitar parceria"
					)}
				</Button>
			</div>

			<div className="mt-auto flex items-center gap-3 pt-10">
				<div className="flex -space-x-2">
					{["A", "B", "C"].map((initial, i) => (
						<span
							key={i}
							className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-neutral-200 to-neutral-400 text-[0.65rem] font-semibold text-neutral-800"
						>
							{initial}
						</span>
					))}
				</div>
				<p className="text-xs leading-snug text-neutral-500">
					Junte-se a mais de <span className="font-semibold text-neutral-800">2.400</span> fornecedores
					premium globalmente.
				</p>
			</div>
		</form>
	)
}
