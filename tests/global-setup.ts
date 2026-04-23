import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(__dirname, "..")
const dbPath = path.join(root, "prisma", "vitest.db")

/**
 * Banco SQLite dedicado aos testes de integração (Prisma).
 * Executa uma vez antes da suíte.
 */
export default async function globalSetup() {
	process.env.DATABASE_URL = "file:./prisma/vitest.db"
	if (fs.existsSync(dbPath)) {
		fs.unlinkSync(dbPath)
	}
	execSync("npx prisma db push --accept-data-loss", {
		cwd: root,
		stdio: "inherit",
		env: { ...process.env, DATABASE_URL: "file:./prisma/vitest.db" },
	})
}
