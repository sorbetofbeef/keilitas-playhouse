import { queryOptions } from '@tanstack/react-query'
import { getFn } from '../util/api'
import type { UserModel } from '@/models/user'

function authQueryOpts() {
  return queryOptions({
    queryKey: ['private', 'user'],
    queryFn: getFn<UserModel>,
  })
}

export { authQueryOpts }
