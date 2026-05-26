import type { ReactNode } from "react"

interface TextBackdropProps {
  children: ReactNode
}

export const TextBackdrop = ({ children }: TextBackdropProps) => {
  return (
    <div className='transition-transform bg-border-primary/80 ease-in-out w-full h-fit group-hover:translate-y-11 absolute mx-auto inset-0 -top-11 p-2'>
      {children}
    </div>
  )
}
