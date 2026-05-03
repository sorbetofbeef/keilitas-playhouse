import type { ReactNode } from "react"
import type { Flow } from "../../../types"

export const NavContent = (props: { flow: Flow; children: ReactNode }) => {
  const { flow, children } = props
  return (
    <nav
      className={`flex justify-end ${flow === "row" ? "flex-row basis-1/2 items-center" : ""}  ${flow === "col" ? "flex-col items-end basis-full" : ""}`}
    >
      {children}
    </nav>
  )
}
