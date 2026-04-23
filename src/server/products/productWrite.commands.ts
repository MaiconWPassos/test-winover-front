import type { PatchProductBody } from "@/features/dashboard/domain/productPatch.schema"
import type { ProductRow } from "@/features/dashboard/domain/product.types"
import { prisma } from "@/server/prisma"

import { patchProductForCompany as patchWithClient, ProductNotFoundError } from "./productWrite.service"

export { ProductNotFoundError }

/** Atualização com cliente Prisma do servidor (rota API não instancia DB). */
export function patchProductForCompany(params: {
	companyId: number
	productId: number
	patch: PatchProductBody
}): Promise<ProductRow> {
	return patchWithClient(prisma, params)
}
