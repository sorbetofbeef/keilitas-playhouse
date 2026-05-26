import { Outlet, createFileRoute } from "@tanstack/react-router"
import { Container } from "@/core/components/containers/Container"

export const Route = createFileRoute("/images")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container
      align='center'
      spacing={{ gapY: 8 }}
    >
      <Outlet />
    </Container>
  )
}
