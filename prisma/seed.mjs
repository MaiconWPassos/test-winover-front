/**
 * Seed padrão — empresa de demonstração (dev / Docker).
 * Credenciais: test@winover.com.br / admin123
 */
import bcrypt from "bcryptjs"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const DEFAULT_COMPANY = {
	name: "Empresa Winover",
	email: "test@winover.com.br",
	/** CNPJ fictício apenas para ambiente de exemplo (14 dígitos). */
	cnpj: "11222333000181",
	passwordPlain: "admin123",
}

/** Catálogo demo para vitrine pública. */
const DEFAULT_PRODUCTS = [
	{ name: "Aura Signature Watch", description: "Caixa em titânio, pulseira couro legítimo.", price: 1250, active: true },
	{ name: "Relógio Solar Eclipse", description: "Movimento solar, resistência 10 ATM.", price: 890, active: true },
	{ name: "Vaso Cerâmica Atelier", description: "Acabamento fosco, peça única de ateliê.", price: 320, active: true },
	{ name: "Luminária Arco Minimal", description: "LED quente regulável, base em mármore.", price: 780, active: true },
	{ name: "Bolsa Tote Couro Nappa", description: "Costura à mão, ferragens ouro fosco.", price: 2100, active: true },
	{ name: "Carteira Slim Heritage", description: "Couro vegetal, compartimentos RFID.", price: 450, active: true },
	{ name: "Escultura Bronze Horizonte", description: "Edição limitada, certificado do artista.", price: 4800, active: true },
	{ name: "Quadro Abstrato Linha", description: "Técnica mista sobre linho, moldura flutuante.", price: 1900, active: true },
	{ name: "Fertilizante NPK 20-05-20", description: "Formulação balanceada para culturas de grãos e pastagens.", price: 189.9, active: true },
	{ name: "Semente de milho híbrido", description: "Alto vigor e tolerância a estresses hídricos.", price: 420, active: true },
	{ name: "Defensivo agrícola — herbicida", description: "Controle pós-emergente de plantas daninhas foliares.", price: 156.5, active: true },
	{ name: "Calcário agrícola", description: "Correção de acidez do solo — PRNT elevado.", price: 72, active: true },
]

async function main() {
	const passwordHash = await bcrypt.hash(DEFAULT_COMPANY.passwordPlain, 10)

	const company = await prisma.company.upsert({
		where: { email: DEFAULT_COMPANY.email },
		update: {
			name: DEFAULT_COMPANY.name,
			cnpj: DEFAULT_COMPANY.cnpj,
			passwordHash,
		},
		create: {
			name: DEFAULT_COMPANY.name,
			email: DEFAULT_COMPANY.email,
			cnpj: DEFAULT_COMPANY.cnpj,
			passwordHash,
		},
	})

	await prisma.product.deleteMany({ where: { companyId: company.id } })
	await prisma.product.createMany({
		data: DEFAULT_PRODUCTS.map((p) => ({
			...p,
			companyId: company.id,
		})),
	})

	console.log(
		"[seed] Company pronta:",
		DEFAULT_COMPANY.email,
		"(senha:",
		DEFAULT_COMPANY.passwordPlain + ")",
	)
	console.log("[seed] Produtos padrão:", DEFAULT_PRODUCTS.length)
}

main()
	.then(() => prisma.$disconnect())
	.catch((e) => {
		console.error("[seed]", e)
		process.exit(1)
	})
