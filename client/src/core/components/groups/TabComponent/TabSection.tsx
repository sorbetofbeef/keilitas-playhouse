import { Box } from "../../containers/Box"
import type { ReactNode } from "react"

export const TabSection = (props: { children: ReactNode }) => {
  return (
    <Box
      spacing={{ pX: 4, pY: 4 }}
      justify='evenly'
      flow='row'
    >
      {props.children}
    </Box>
  )
}
