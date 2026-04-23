import { useMutation, useQueryClient } from "@tanstack/react-query"

import { getProductsQueryKey } from "@/features/dashboard/hooks/useProductsQuery"
import { setCompanyProductActive } from "@/features/dashboard/infrastructure/productRepository"

export function useUpdateProductActive() {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, active }: { id: number; active: boolean }) =>
			setCompanyProductActive(id, active),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: getProductsQueryKey() })
		},
	})
}
