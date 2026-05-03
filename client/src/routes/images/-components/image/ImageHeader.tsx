import { Box } from "@/core/components/containers/Box"
import { TextBackdrop } from "@/core/components/overlays/TextBackdrop"
import { Heading } from "@/core/components/typography/Heading"

interface ImageHeaderProps {
  title: string
}

export const ImageHeader = ({ title }: ImageHeaderProps) => {
  return (
    <Box position={{ relative: { top: 0 } }}>
      <TextBackdrop>
        <Heading
          varient='overlay'
          size='lg'
          tag='h1'
          decoration={["bd"]}
        >
          {title}
        </Heading>
      </TextBackdrop>
    </Box>
  )
}
