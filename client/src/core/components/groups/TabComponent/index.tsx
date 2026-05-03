import { TabbedContextProvider } from './context/TabContextFactory'
import type { ReactNode } from 'react'
import { TabWrapper } from '@/core/components/groups/TabComponent/TabWrapper'

export const TabComponent = (props: {
  children: ReactNode
  categories: Array<string>
  initialTab: string
}) => {
  const { children, categories, initialTab } = props
  return (
    <TabbedContextProvider initialData={{ categories, initialTab }}>
      <TabWrapper>{children}</TabWrapper>
    </TabbedContextProvider>
  )
}
