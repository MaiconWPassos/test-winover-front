import path from "node:path"
import { defineConfig } from "vitest/config"

export default defineConfig({
	test: {
		/** Evita corrida no SQLite compartilhado entre `tests/integration/*.test.ts`. */
		maxWorkers: 1,
		globals: true,
		environment: "jsdom",
		environmentMatchGlobs: [
			["tests/integration/**", "node"],
			["src/features/dashboard/domain/**/*.test.ts", "node"],
			["src/features/dashboard/formatters/**/*.test.ts", "node"],
			["src/features/storefront/domain/**/*.test.ts", "node"],
			["src/features/cart/**/*.test.ts", "node"],
			["src/server/**/*.test.ts", "node"],
			["src/features/auth/infrastructure/authSchemas.test.ts", "node"],
		],
		include: ["src/**/*.test.ts", "src/**/*.test.tsx", "tests/**/*.test.ts"],
		globalSetup: ["./tests/global-setup.ts"],
		setupFiles: ["./tests/setup-react.ts"],
		env: {
			DATABASE_URL: "file:./prisma/vitest.db",
		},
		testTimeout: 30_000,
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "src"),
		},
	},
})
