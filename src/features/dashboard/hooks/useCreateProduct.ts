import { useMutation, useQueryClient } from "@tanstack/react-query"

import type { CreateProductApiBody } from "@/features/dashboard/domain/productCreate.schema"
import { getProductsQueryKey } from "@/features/dashboard/hooks/useProductsQuery"
import { createCompanyProduct } from "@/features/dashboard/infrastructure/productRepository"

export function useCreateProduct() {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (body: CreateProductApiBody) => createCompanyProduct(body),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: getProductsQueryKey() })
		},
	})
}
