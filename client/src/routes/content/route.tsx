import { Outlet, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import { Box } from '@/core/components/containers/Box'
import { Container } from '@/core/components/containers/Container'
import { TabComponent } from '@/core/components/groups/TabComponent'
import { Section } from '@/core/components/surfaces/Section'

const initialData = {
  initialTab: 'images',
  categories: ['images', 'videos', 'all_media'],
}

export const Route = createFileRoute('/content')({
  component: RouteComponent,
})
function RouteComponent() {
  const navigator = useNavigate()
  const mountRef = useRef(false)

  mountRef.current = true
  useEffect(() => {
    if (mountRef.current) {
      navigator({ to: `/content/${initialData.initialTab}` })
    }
    return () => {
      mountRef.current = false
    }
  }, [navigator])
  return (
    <Container align='center'>
      <Section
        header={{
          text: 'Content',
          align: 'start',
          size: 'md',
          type: 'title',
        }}
      >
        <Box flow='col'>
          <TabComponent {...initialData}>
            <Outlet />
          </TabComponent>
        </Box>
      </Section>
    </Container>
  )
}
