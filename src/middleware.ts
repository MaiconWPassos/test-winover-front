import { defineMiddleware } from "astro:middleware"
import { getSessionFromRequest } from "@/server/session/sessionToken"

export const onRequest = defineMiddleware(async (context, next) => {
	const session = getSessionFromRequest(context.request)
	context.locals.session = session

	const path = context.url.pathname

	if (path.startsWith("/dashboard")) {
		if (!session) {
			return context.redirect("/auth")
		}
	}

	if (path === "/auth" || path.startsWith("/auth/")) {
		if (session) {
			return context.redirect("/dashboard")
		}
	}

	return next()
})
