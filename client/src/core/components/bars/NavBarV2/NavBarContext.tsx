import type { Dispatch, ReactNode, SetStateAction } from "react"
import { createContext, useContext, useState } from "react"

type NavBarContextProps = {
  isMobile: boolean
  sidePanelOpen: boolean
  openSidePanel: () => void
  closeSidePanel: () => void
  currentKey: number
  theme: NavBarTheme
  setCurrentIndex: Dispatch<SetStateAction<number>>
}

type TabsProviderProps = {
  children: ReactNode
}

const initialContext: NavBarContextProps = {
  currentIndex: 0,
  setCurrentIndex: () => {},
}

const TabsContext = createContext<NavBarContextProps>(initialContext)

export default function TabsProvider({ children }: TabsProviderProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0)

  return (
    <TabsContext.Provider value={{ currentIndex, setCurrentIndex }}>
      {children}
    </TabsContext.Provider>
  )
}

export function useTabsContext(): NavBarContextProps {
  const context = useContext(TabsContext)
  if (context === undefined) {
    throw new Error("useTabs must be used within a TabsProvider")
  }
  return context
}
