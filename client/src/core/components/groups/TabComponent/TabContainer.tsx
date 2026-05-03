import { Box } from '../../containers/Box'
import type { ReactNode } from 'react'

export const TabContainer = (props: { children: ReactNode }) => {
  return <Box flow="col">{props.children}</Box>
}
