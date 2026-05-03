import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useServerFn } from '@tanstack/react-start'
import { fetchAuthedUser } from './service'

export default function useAuthUser() {
  const fetch = useServerFn(fetchAuthedUser)
  const {
    status,
    error,
    data: user,
  } = useQuery({
    queryKey: ['user'],
    queryFn: () => fetch(),
  })

  return useMemo(() => {
    return {
      status,
      error,
      user,
    }
  }, [status, error, user])
}
