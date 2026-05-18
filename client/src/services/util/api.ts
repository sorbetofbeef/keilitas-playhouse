const getBaseURL = () => {
  return 'http://localhost:3000'
}

export async function getFn<T>({
  queryKey,
}: {
  queryKey: ReadonlyArray<unknown>
}): Promise<T> {
  const BASE_URL = getBaseURL()
  console.log('From getFn: ', BASE_URL)
  const path = queryKey.join('/')
  const url = new URL(`/api/v1/${path}`, BASE_URL)
  console.log(url)
  const res = await fetch(url)
  console.log(res)
  const payload = await res.json()
  console.log(payload)
  return payload as T
}

export async function deleteFn<T>({
  mutationKey,
  data,
}: {
  mutationKey: ReadonlyArray<unknown>
  data: FormData
}): Promise<T> {
  const BASE_URL = getBaseURL()
  console.log('From deleteFn: ', BASE_URL)
  const path = mutationKey.join('/')
  const url = new URL(`/api/v1/${path}`, BASE_URL)
  const res = await fetch(url, {
    body: data,
    method: 'DELETE',
  })
  const payload = await res.json()
  return payload as T
}

export async function postFn<T>({
  mutationKey,
  data,
}: {
  mutationKey: ReadonlyArray<unknown>
  data?: FormData
}): Promise<T> {
  const BASE_URL = getBaseURL()
  console.log('From postFn: ', BASE_URL)
  const path = mutationKey.join('/')
  const url = new URL(`/api/v1/${path}`, BASE_URL)
  const res = await fetch(url, {
    body: data,
    method: 'POST',
  })
  const payload = await res.json()
  console.log('From PostFn: ', payload)
  return payload as T
}

export async function putFn<T>({
  mutationKey,
  data,
}: {
  mutationKey: ReadonlyArray<unknown>
  data: FormData
}): Promise<T> {
  const BASE_URL = getBaseURL()
  console.log('From putFn: ', BASE_URL)
  const path = mutationKey.join('/')
  const url = new URL(`/api/v1/${path}`, BASE_URL)
  const res = await fetch(url, {
    body: data,
    method: 'PUT',
  })
  const payload = await res.json()
  return payload as T
}
