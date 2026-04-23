import * as React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render } from "@testing-library/react"

export function createTestQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: { retry: false },
			mutations: { retry: false },
		},
	})
}

export function renderWithQueryClient(ui: React.ReactElement, client?: QueryClient) {
	const qc = client ?? createTestQueryClient()
	return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>)
}
