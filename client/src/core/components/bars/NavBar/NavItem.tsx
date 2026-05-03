import { useNavContext } from './NavBarWrapper'
import type { ReactNode } from 'react'

export function NavItem(props: { children: ReactNode; navKey?: string }) {
  const { navKey, children } = props
  const { navRoutes } = useNavContext()!

  const isFocused = !!navKey && navRoutes.get(navKey)?.focus

  return (
    <li
      className={`${isFocused ? 'border-b-primary' : 'border-b-transparent'} border-b-2 relative list-none`}
    >
      {children}
    </li>
  )
}
