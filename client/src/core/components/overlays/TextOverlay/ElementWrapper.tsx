import type { ReactNode } from "react"

export function ElementWrapper(props: { children: ReactNode }) {
  const { children } = props
  return <div className='group relative overflow-hidden'>{children}</div>
}
