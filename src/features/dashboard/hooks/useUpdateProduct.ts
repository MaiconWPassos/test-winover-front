import { useMutation, useQueryClient } from "@tanstack/react-query"

import { getProductsQueryKey } from "@/features/dashboard/hooks/useProductsQuery"
import {
	type UpdateProductApiBody,
	updateCompanyProduct,
} from "@/features/dashboard/infrastructure/productRepository"

export function useUpdateProduct() {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, body }: { id: number; body: UpdateProductApiBody }) => updateCompanyProduct(id, body),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: getProductsQueryKey() })
		},
	})
}
