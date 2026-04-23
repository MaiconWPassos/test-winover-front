/**
 * Após login ou cadastro a API envia `Set-Cookie` (sessão).
 * `replace` evita voltar ao formulário com botão "voltar".
 * Microtask dá tempo ao browser aplicar o cookie antes do GET em `/dashboard`.
 */
export function redirectToDashboardAfterAuth(): void {
	if (typeof window === "undefined") return
	queueMicrotask(() => {
		window.location.replace("/dashboard")
	})
}
