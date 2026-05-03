import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Container } from '@/core/components/containers/Container'

export const Route = createFileRoute('/profile')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container align='center'>
      <Outlet />
    </Container>
  )
}
