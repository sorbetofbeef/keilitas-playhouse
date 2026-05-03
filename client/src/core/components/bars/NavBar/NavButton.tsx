import { Link } from '@tanstack/react-router'
import { TextButton } from '../../buttons/Button'
import { useNavContext } from './NavBarWrapper'
import type { ReactNode } from 'react'

export const NavButton = (props: {
  children: ReactNode
  to: string
  navKey?: string
  onClick?: (show: boolean) => void
}) => {
  const { to, children, navKey, onClick } = props

  const { handleActivate } = useNavContext()!

  return (
    <Link
      onClick={
        onClick ?
          () => {
            onClick(false)

            if (navKey) {
              handleActivate(navKey)
            }
          }
        : () => {
            if (navKey) {
              handleActivate(navKey)
            }
          }
      }
      to={to}
    >
      <TextButton
        varient='transparent'
        size='sm'
      >
        {children}
      </TextButton>
    </Link>
  )
}
