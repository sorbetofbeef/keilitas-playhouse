import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Container } from '@/core/components/containers/Container'

export const Route = createFileRoute('/auth')({
  component: AuthLayoutComponent,
})

function AuthLayoutComponent() {
  return (
    <Container align='center'>
      <Outlet />
    </Container>
  )
}
