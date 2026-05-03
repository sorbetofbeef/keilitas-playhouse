import { useTabbedContext } from './context/TabContextFactory'
import { TabBar } from './TabBar'
import { TabBarItem } from './TabBarItem'
import { TabContainer } from './TabContainer'
import { TabSection } from './TabSection'
import type { ReactNode } from 'react'

export function TabWrapper(props: { children: ReactNode }) {
  const { children } = props
  const { tabBar, currentTab, setCurrentTab } = useTabbedContext()

  return (
    <TabContainer>
      <TabBar>
        {Array.from(tabBar).map(([key, value]) => (
          <TabBarItem
            key={key}
            currentTab={currentTab}
            config={value}
            onClick={setCurrentTab}
          />
        ))}
      </TabBar>
      <TabSection>{children}</TabSection>
    </TabContainer>
  )
}
