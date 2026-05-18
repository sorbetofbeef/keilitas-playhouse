import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"
import { useId } from "react"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import indexCSS from "../index.css?url"
import type { QueryClient } from "@tanstack/react-query"
import type { AuthModel } from "@/models/auth"
import { NavBar } from "@/core/components/bars/NavBar"
import { ToastProvider } from "@/core/components/notifications/Toast/ToastProvider"
import MainContainer from "@/core/components/MainContainer"
import { NotFound } from "@/core/components/errors/NotFoundError"
import { DefaultCatchBoundary } from "@/core/components/errors/DefaultCatchComponent"
import { getAuthSession } from "@/lib/session/session"

export interface MyRouterContext {
  queryClient: QueryClient
  auth: AuthModel | undefined
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Keilita's Playhouse",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: indexCSS,
      },
    ],
  }),
  errorComponent: (props) => {
    return <DefaultCatchBoundary {...props} />
  },
  notFoundComponent: () => <NotFound />,
  component: RootDocument,
  shellComponent: RootDocument,
})

function RootDocument() {
  const mainID = useId()
  const ctx = Route.useRouteContext()

  return (
    <html lang='en'>
      <head>
        <HeadContent />
      </head>
      <body>
        <ToastProvider
          ctx={ctx}
          defaultDuration={5000}
        >
          <div id='toasts' />
          <div id='modal' />
          <NavBar />
          <MainContainer id={mainID}>
            <Outlet />
          </MainContainer>
        </ToastProvider>
        <TanStackRouterDevtools position='bottom-right' />
        <ReactQueryDevtools buttonPosition='bottom-left' />
        <Scripts />
      </body>
    </html>
  )
}
