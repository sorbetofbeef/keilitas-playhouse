import { Outlet, createFileRoute } from "@tanstack/react-router"
import { Section } from "@/core/components/surfaces/Section"
import { Box } from "@/core/components/containers/Box"
import { Container } from "@/core/components/containers/Container"

export const Route = createFileRoute("/videos")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container
      align='center'
      justify='center'
    >
      <Outlet />
    </Container>
  )
}
