import { createMiddleware } from "@tanstack/react-start"
import { redirect } from "@tanstack/react-router"
import { authSession } from "../session/session.server"
import { setSessionUser } from "../session/session"
// import { refreshAccessToken } from "./refresh-auth.server"
import type { AuthModel } from "@/models/auth"
import { getAuth } from "@/db/repo.server"

export const getAuthMW = createMiddleware().server(async ({ next }) => {
  const session = await authSession()
  console.log(session.data.user_id)
  if (!session.data.user_id) {
    console.log(session)
    throw redirect({ to: "/auth/login" })
  }
  const auth = await getAuth({ user_id: session.data.user_id })
  return await next({ context: { auth } })
})

// export const authRequestMW = createMiddleware({ type: "function" })
//   .middleware([getAuthSessionMW])
//   .client(async ({ context, sendContext }) => {})
//   .server(async ({ next, context }) => {
//     let { auth } = context
//     request.headers.append("Authorization", `Bearer ${auth.access_token}`)
//     if (Date.now() >= auth.access_expirey.getTime()) {
//       const { access_token, access_expirey, refresh_expirey, refresh_token } =
//         await refreshAccessToken({
//           refresh_expirey: auth.refresh_expirey,
//           refresh_token: auth.refresh_token,
//         })
//       auth = {
//         ...auth,
//         access_expirey,
//         access_token,
//         refresh_token,
//         refresh_expirey,
//       }
//     }
//
//     return await next({ context: { auth } })
//   })

export const setAuthUserMW = createMiddleware().server(async ({ next }) => {
  const result = await next()
  const data = (await result.response.json()) as AuthModel
  console.log("From setAuthUserMW: ", data)
  await setSessionUser({ data })
  return result
})
