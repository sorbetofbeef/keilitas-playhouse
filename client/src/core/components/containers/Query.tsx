import type { ReactNode } from "react"

export const Query = (props: { children: ReactNode; name?: string }) => {
	let query: string
	if (props.name) {
		query = `@container/${props.name}`
	} else {
		query = "@container"
	}
	return <div className={`${query}`}>{props.children}</div>
}
