import type { ReactNode } from "react"

export function TabBar(props: { children: ReactNode }) {
	const { children } = props
	if (children) {
		return (
			<nav className='flex flex-row flex-nowrap w-full list-none'>
				{children}
			</nav>
		)
	}
	return <nav> Loading... </nav>
}
