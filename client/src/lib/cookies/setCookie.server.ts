import { getCookie, setCookie } from "@tanstack/react-start/server"
import type { AuthModel } from "@/models/auth"

export function setAuthCookie(auth: AuthModel) {
  setCookie("access_token", auth.access_token, {
    expires: auth.access_expirey,
    domain: "http://localhost:3000",
    secure: true,
    httpOnly: true,
  })
  setCookie("refresh_token", auth.refresh_token, {
    expires: auth.refresh_expirey,
    domain: "http://localhost:300",
    secure: true,
    httpOnly: true,
  })
}
