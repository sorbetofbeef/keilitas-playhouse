import { useNavContext } from "./NavBarWrapper"
import type { ReactNode } from "react"
import type { AuthModel } from "@/models/auth"
import type { Flow } from "../../../types"
import type { NavRoute } from "./NavBar.types"

export function NavSection(props: {
  children: (item: NavRoute, key?: string) => ReactNode
  flow: Flow
  auth?: AuthModel
}) {
  const { children, auth, flow } = props
  const context = useNavContext()!
  let navRoutes: Array<[string, NavRoute]> = []
  for (const [key, value] of context.navRoutes) {
    if (auth && auth.access_token) {
      if (key !== "login" && key !== "register") {
        navRoutes = [...navRoutes, [key, value]]
      }
    } else {
      if (key === "login" || key === "register") {
        navRoutes = [...navRoutes, [key, value]]
      }
    }
  }

  return (
    <ul
      className={`list-none flex ${flow === "row" ? "flex-row items-stretch gap-x-5" : ""}  ${flow === "col" ? "flex-col mt-20 items-stretch gap-y-5" : ""} justify-end`}
    >
      {navRoutes.map(([key, item]) => {
        return children(item, key)
      })}
    </ul>
  )
}
