import { motion } from "motion/react"
import type { ReactNode } from "react"

export const GridContainer = (props: { children: ReactNode; cx: string }) => {
	return (
		<motion.div
			layout
			className={`w-full gap-x-2 gap-y-2 grid justify-start items-center grid-cols-1 ${props.cx}`}
		></motion.div>
	)
}
