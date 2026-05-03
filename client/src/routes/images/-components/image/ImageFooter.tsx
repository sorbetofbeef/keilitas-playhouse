import { Box } from "@/core/components/containers/Box"
import { Paper } from "@/core/components/surfaces/Paper"
import { Text } from "@/core/components/typography/Text"

interface ImageFooterProps {
  description?: string
  owner?: string
  created_at?: string
}

export const ImageFooter = ({
  created_at,
  owner,
  description,
}: ImageFooterProps) => {
  return (
    <Paper size='fit'>
      <Box
        flow='row'
        justify='evenly'
      >
        <Text>{description}</Text>
        <Text>{owner}</Text>
        <Text>{created_at}</Text>
      </Box>
    </Paper>
  )
}
