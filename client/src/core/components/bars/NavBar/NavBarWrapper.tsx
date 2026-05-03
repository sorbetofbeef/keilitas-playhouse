import { AnimatePresence } from 'motion/react'
import { createContext, use, useRef, useState } from 'react'
import { IconButton } from '../../buttons/Button'
import { DimBackground } from '../../modals/DimBackdrop'
import { Logo } from './Logo'
import { NavButton } from './NavButton'
import { NavContainer } from './NavContainer'
import { NavContent } from './NavContent'
import { NavHeader } from './NavHeader'
import { NavHeaderSection } from './NavHeaderSection'
import { NavItem } from './NavItem'
import { NavSection } from './NavSection'
import { NavSidePanel } from './NavSidePanel'
import { SearchBar } from './SearchBar'
import type { AuthModel } from '@/models/auth'
import type { ChangeEvent, SubmitEvent } from 'react'
import type {
  NavContext,
  NavHeaderItems,
  NavRoute,
  NavRoutes,
} from './NavBar.types'
import useMediaQuery from '@/core/hooks/useMediaQuery'

const NavComponentContext = createContext<NavContext | null>(null)

export function NavBarWrapper(props: { auth?: AuthModel; routes: NavRoutes }) {
  const { routes, auth } = props
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [navRoutes, setNavRoutes] = useState<NavRoutes>(routes)

  const handleActivate = (key?: string) => {
    const newMap = new Map<string, NavRoute>()
    for (const [k, v] of navRoutes) {
      if (key && k === key) {
        newMap.set(key, { ...v, focus: true })
      } else {
        newMap.set(k, { ...v, focus: false })
      }
    }
    setNavRoutes(new Map(newMap))
  }

  const searchRef = useRef<(HTMLInputElement & HTMLTextAreaElement) | null>(
    null,
  )

  const [searchTerm, setSearchTerm] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const handleSidePanel = (show: boolean) => {
    setIsOpen(show)
  }
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }

  const navHeaderItems: NavHeaderItems = {
    logo: {
      to: '/',
      config: {
        path: '/app/images/logo/xs/logo.png',
        res: [20, 20],
        alt: 'logo',
      },
    },
    searchBar: {
      icon: 'search',
      ref: searchRef,
      config: {
        id: 0,
        name: 'search',
        type: 'text',
      },
      onSubmit: (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
      },
    },
    sideMenu: {
      icons: ['menu', 'close'],
      onClick(e) {
        e.preventDefault()
      },
    },
  }

  const navContext: NavContext = {
    navRoutes,
    searchTerm,
    isMobile,
    handleSearch,
    handleActivate,
  }

  return (
    <NavComponentContext value={navContext}>
      <NavContainer>
        <NavHeader>
          <NavHeaderSection>
            <NavItem>
              <Logo
                to={navHeaderItems.logo.to}
                config={navHeaderItems.logo.config}
                onClick={() => handleActivate()}
              />
            </NavItem>
            <NavItem>
              <SearchBar config={navHeaderItems.searchBar.config} />
            </NavItem>
          </NavHeaderSection>
        </NavHeader>
        {!isMobile ?
          <NavContent flow='row'>
            <NavSection
              auth={auth}
              flow='row'
            >
              {(i, key) => (
                <NavItem
                  key={key}
                  navKey={key}
                >
                  <NavButton
                    to={i.to}
                    navKey={key}
                    onClick={i.onClick ?? undefined}
                  >
                    {i.label}
                  </NavButton>
                </NavItem>
              )}
            </NavSection>
          </NavContent>
        : null}
      </NavContainer>
      {isMobile ?
        <>
          <IconButton
            onClick={() => handleSidePanel(!isOpen)}
            icon={isOpen ? 'close' : 'menu'}
            size='sm'
            className='fixed z-200 top-2 right-3'
          />
          <AnimatePresence>
            {isOpen ?
              <>
                <DimBackground onClick={() => handleSidePanel(false)} />
                <NavSidePanel>
                  <NavContent flow='col'>
                    <NavSection
                      auth={auth}
                      flow='col'
                    >
                      {(i, key) => (
                        <NavItem
                          key={key}
                          navKey={key}
                        >
                          <NavButton
                            onClick={handleSidePanel}
                            to={i.to}
                            navKey={key}
                          >
                            {i.label}
                          </NavButton>
                        </NavItem>
                      )}
                    </NavSection>
                  </NavContent>
                </NavSidePanel>
              </>
            : null}
          </AnimatePresence>
        </>
      : null}
    </NavComponentContext>
  )
}

export const useNavContext = () => {
  const values = use(NavComponentContext)
  return values
}
