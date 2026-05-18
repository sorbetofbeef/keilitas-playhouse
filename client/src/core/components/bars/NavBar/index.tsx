import { useEffect, useState } from 'react'
import { useServerFn } from '@tanstack/react-start'
import { NavBarWrapper } from './NavBarWrapper'
import type { NavRoute } from './NavBar.types'
import type { AuthModel } from '@/models/auth'
import useAuthService from '@/services/auth/useAuthService'
import { getAuthSession } from '@/lib/session/session'

export const NavBar = () => {
  const getAuth = useServerFn(getAuthSession)
  const { logout } = useAuthService()
  const { logoutFn, status, err } = logout
  const [auth, setAuth] = useState<AuthModel | undefined>()

  useEffect(() => {
    const getAuthUser = async () => {
      setAuth(await getAuth())
    }

    getAuthUser()
  }, [])

  const nav = {
    profile: { to: '/profile', label: 'User', focus: false },
    content: { to: '/content/images', label: 'Library', focus: false },
    images: { to: '/images', label: 'Images', focus: false },
    logout: {
      to: '/',
      onClick: () => {
        logoutFn()
      },
      label: 'Logout',
      focus: false,
    },
    login: { to: '/auth/login', label: 'Login', focus: false },
    register: { to: '/auth/register', label: 'Register', focus: false },
  }
  const navRoutes: Map<string, NavRoute> = new Map<string, NavRoute>(
    Object.entries(nav),
  )

  return (
    <NavBarWrapper
      auth={auth}
      routes={navRoutes}
    />
  )
}
