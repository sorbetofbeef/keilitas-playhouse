import type { ReactNode } from "react"

export function NavHeaderSection(props: { children: ReactNode }) {
	const { children } = props

	return (
		<ul
			className={`list-none flex flex-row basis-full justify-start gap-x-10 items-center`}
		>
			{children}
		</ul>
	)
}
