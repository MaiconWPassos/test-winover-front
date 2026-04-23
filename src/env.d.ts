/// <reference types="astro/client" />

declare namespace App {
	interface Locals {
		session: { companyId: number; email: string } | null
	}
}
