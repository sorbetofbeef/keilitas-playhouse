import type { ChangeEvent, MouseEvent, RefObject, SubmitEvent } from "react"
import type { BaseInputConfig, Icons } from "../../../types"
import type { VariantDetail } from "@/models/processor"

interface NavRoute {
  to: string
  label: string
  focus: boolean
  onClick?: <T>(data?: T) => Promise<void> | void
}

interface NavLogo {
  config: VariantDetail
  to: string
}

interface NavSearch {
  ref: RefObject<(HTMLInputElement & HTMLTextAreaElement) | null>
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
  config: BaseInputConfig
  icon: Icons
}

interface NavPanelTrigger {
  onClick: (e: MouseEvent<HTMLButtonElement>) => void
  icons: [Icons, Icons]
}

interface NavHeaderItems {
  logo: NavLogo
  searchBar: NavSearch
  sideMenu: NavPanelTrigger
}

type NavRoutes = Map<string, NavRoute>

type NavFocusAction = (key: string) => void
type NavSearchAction = (e: ChangeEvent<HTMLInputElement>) => void

interface NavContext {
  navRoutes: NavRoutes
  searchTerm: string
  isMobile: boolean
  handleSearch: NavSearchAction
  handleActivate: NavFocusAction
}

export type {
  NavContext,
  NavFocusAction,
  NavHeaderItems,
  NavLogo,
  NavPanelTrigger,
  NavRoute,
  NavRoutes,
  NavSearch,
}
