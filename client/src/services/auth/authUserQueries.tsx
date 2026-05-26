import { queryOptions } from "@tanstack/react-query"
import { getAuthUser } from "./auth.functions"

function authQueryOpts() {
  return queryOptions({
    queryKey: ["private", "user"],
    queryFn: getAuthUser,
  })
}

export { authQueryOpts }
