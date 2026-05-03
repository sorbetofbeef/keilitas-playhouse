import { Box } from "@/core/components/containers/Box"
import { StaticImage } from "@/core/components/images/Image"
import type { ImageModel } from "@/models/image"

interface ImageContentProps {
  image: ImageModel
}

export default function ImageContent({ image }: ImageContentProps) {
  return (
    <Box flow='col'>
      <StaticImage
        config={image.config.config?.xl}
        shape='rounded'
      />
    </Box>
  )
}
