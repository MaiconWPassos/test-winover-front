import { prisma } from "@/server/prisma"

export async function findCompanyByEmail(email: string) {
	return prisma.company.findUnique({ where: { email } })
}

export async function findFirstCompanyConflictingRegister(email: string, cnpj: string) {
	return prisma.company.findFirst({
		where: { OR: [{ email }, { cnpj: cnpj }] },
	})
}

export async function createCompany(data: {
	name: string
	email: string
	cnpj: string
	passwordHash: string
}) {
	return prisma.company.create({ data })
}

/** Dados mínimos para SSR do painel (sem expor o cliente Prisma às páginas). */
export async function findCompanyByIdForDashboard(id: number) {
	return prisma.company.findUnique({
		where: { id },
		select: { id: true, name: true },
	})
}
