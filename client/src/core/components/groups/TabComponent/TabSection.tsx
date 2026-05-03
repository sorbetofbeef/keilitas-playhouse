import { Box } from '../../containers/Box'
import type { ReactNode } from 'react'

export const TabSection = (props: { children: ReactNode }) => {
  return (
    <Box spacing={6} align="evenly" flow="row">
      {props.children}
    </Box>
  )
}
