import { Box } from "@/core/components/containers/Box"
import { TextBackdrop } from "@/core/components/overlays/TextOverlay/TextBackdrop"
import { Heading } from "@/core/components/typography/Heading"

interface ImageHeaderProps {
  title: string
}

export const ImageHeader = ({ title }: ImageHeaderProps) => {
  return (
    <Box
      position='relative'
      placement={{ top: 0 }}
    >
      <TextBackdrop>
        <Heading
          varient='overlay'
          size='lg'
          tag='h1'
          decorations={["bd"]}
        >
          {title}
        </Heading>
      </TextBackdrop>
    </Box>
  )
}
