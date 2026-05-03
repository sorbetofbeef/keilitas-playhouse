import type { ReactNode } from "react"
import { Box } from "@/core/components/containers/Box"

interface ImagesProps {
  children: ReactNode
}

export const Images = ({ children }: ImagesProps) => {
  return <Box flow='row'>{children}</Box>
}
