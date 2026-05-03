import { Link } from "@tanstack/react-router"
import type { ReactNode } from "react"

export const LinkWrapper = (props: { link: string; children: ReactNode }) => {
	return <Link to={props.link}>{props.children}</Link>
}
