import ImageContent from './image/ImageContent'
import { ImageFooter } from './image/ImageFooter'
import { ImageHeader } from './image/ImageHeader'
import type { ImageModel } from '@/models/image'
import { Box } from '@/core/components/containers/Box'
import { Spinner } from '@/core/components/loading/Spinner'
import { Paper } from '@/core/components/surfaces/Paper'

interface ImageSectionProps {
  image?: ImageModel
}

export const ImageSection = ({ image }: ImageSectionProps) => {
  if (image) {
    return (
      <Paper size='fit'>
        <Box flow='col'>
          <ImageHeader title={image.title} />
          <ImageContent image={image} />
          <ImageFooter created_at={image.created_at} />
        </Box>
      </Paper>
    )
  } else {
    ;<Spinner size='3xl' />
  }
}
