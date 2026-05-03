import type { ReactNode } from "react"

export const NavHeader = (props: { children: ReactNode }) => {
	const { children } = props
	return (
		<nav className={`flex flex-row basis-full justify-start items-stretch`}>
			{children}
		</nav>
	)
}
