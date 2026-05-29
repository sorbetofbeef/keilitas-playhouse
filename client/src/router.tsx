import { createRouter } from "@tanstack/react-router"
import { QueryClient } from "@tanstack/react-query"
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query"
import { routeTree } from "./routeTree.gen"
import { NotFound } from "./core/components/errors/NotFoundError"
import { DefaultCatchBoundary } from "./core/components/errors/DefaultCatchComponent"
import { getUnsafeAuthUser } from "./lib/session/session.functions"

// Create a new router instance
export const getRouter = async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 20,
      },
    },
  })

  const auth = await getUnsafeAuthUser()

  const router = createRouter({
    context: {
      queryClient,
      auth: auth,
    },
    defaultPreload: "intent",
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: () => <NotFound />,
  })
  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  })
  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
