import type { ImageModel } from "@/models/image"
import { Box } from "@/core/components/containers/Box"
import { StaticImage } from "@/core/components/images/Image"

interface ImageContentProps {
  image: ImageModel
}

export default function ImageContent({ image }: ImageContentProps) {
  return (
    <Box flow='col'>
      <StaticImage
        config={image.details.varients?.xl}
        shape='rounded'
      />
    </Box>
  )
}
