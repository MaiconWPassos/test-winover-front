import * as React from "react"

/** Valor atrasado para debounce (ex.: texto de busca antes de disparar a API). */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
	const [debounced, setDebounced] = React.useState(value)

	React.useEffect(() => {
		const id = globalThis.setTimeout(() => setDebounced(value), delayMs)
		return () => globalThis.clearTimeout(id)
	}, [value, delayMs])

	return debounced
}
