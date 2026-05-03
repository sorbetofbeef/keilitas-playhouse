import { createContext, use, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Category, TabBarOptions, TabbedContext } from '../Tabbed.types'
import { createTitleText } from '@/core/util/strings'

// Create a factory function to generate the context components
const Context = createContext<TabbedContext | undefined>(undefined)

export const useTabbedContext = (): TabbedContext => {
  const context = use(Context)
  if (context === undefined) {
    throw new Error(
      'useTabbedContext must be used within a TabbedContextProvider',
    )
  }
  return context
}

export const TabbedContextProvider = ({
  children,
  initialData,
}: {
  children: ReactNode
  initialData: {
    categories: Array<Category>
    initialTab: Category
  }
}) => {
  const { categories, initialTab } = initialData
  const [currentTab, setCurrentTab] = useState<Category>(initialTab)
  const tabBar = new Map<Category, TabBarOptions>()
  for (const c of categories) {
    tabBar.set(c, {
      to: `/content/${c}`,
      label: createTitleText(c),
      focus: c === currentTab,
    })
  }

  // Use useMemo to prevent unnecessary re-renders of consuming components
  const value = useMemo(
    () => ({
      tabBar,
      currentTab,
      setCurrentTab,
    }),
    [currentTab, tabBar],
  )

  return <Context value={value}>{children}</Context>
}
