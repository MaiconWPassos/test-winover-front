import { AuthSplitLayout } from "@/components/auth/layout/AuthSplitLayout"
import { LoginForm } from "@/components/auth/forms/LoginForm"
import { RegisterForm } from "@/components/auth/forms/RegisterForm"

/**
 * Página de auth: formulários leem estado e ações em `useAuthStore` (Zustand).
 */
export default function AuthPage() {
	return (
		<AuthSplitLayout
			registerPanel={<RegisterForm />}
			loginPanel={<LoginForm />}
		/>
	)
}
