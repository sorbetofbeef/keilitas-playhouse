import { createMiddleware } from '@tanstack/react-start'
import { redirect } from '@tanstack/react-router'
import { authSession } from '../session/session.server'
import { setSessionUser } from '../session/session'
import { refreshAccessToken } from './refresh-auth'
import type { AuthModel } from '@/models/auth'
import { getAuth } from '@/db/repo.server'

export const getAuthMW = createMiddleware().server(async ({ next }) => {
  const session = await authSession()
  console.log(session.data.user_id)
  if (!session.data.user_id) {
    console.log(session)
    throw redirect({ to: '/auth/login' })
  }
  const auth = await getAuth({ user_id: session.data.user_id })
  return await next({ context: { auth } })
})

export const authRequestMW = createMiddleware()
  .middleware([getAuthMW])
  .server(async ({ next, context, request }) => {
    const {
      auth: { access_token, refresh_expirey, refresh_token },
    } = context
    request.headers.append('Authorization', `Bearer ${access_token}`)

    const result = await next({ context })
    console.log('From Auth Request Middleware: ', result)
    console.log('From Auth Request Middleware: ', result.request)
    console.log('From Auth Request Middleware: ', result.response)
    if (result.response.status === 401) {
      const newToken = await refreshAccessToken({
        refresh_expirey,
        refresh_token,
      })
      console.log('newToken: ', newToken)
      const req = new Request(result.request)
      console.log('new Request: ', req)
      req.headers.set('Authorization', `Bearer ${newToken}`)
      result.response = await fetch(req)
    }
    return result
  })

export const setAuthUserMW = createMiddleware().server(async ({ next }) => {
  const result = await next()
  const data = (await result.response.json()) as AuthModel
  console.log('From setAuthUserMW: ', data)
  await setSessionUser({ data })
  return result
})
