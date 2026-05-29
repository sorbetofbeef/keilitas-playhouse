export const setAuthHeader = (token: string): HeadersInit => {
  return { Authorization: `Bearer ${token}` }
}
