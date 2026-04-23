import type { PublicCatalogQueryInput } from "@/features/storefront/domain/publicCatalogQuery.schema"
import type { PublicCatalogResponse } from "@/features/storefront/domain/publicCatalog.types"
import { prisma } from "@/server/prisma"

import { listPublicCatalog as listWithClient } from "./publicCatalog.service"

/** Listagem pública com cliente Prisma do servidor. */
export function listPublicCatalog(input: PublicCatalogQueryInput): Promise<PublicCatalogResponse> {
	return listWithClient(prisma, input)
}
