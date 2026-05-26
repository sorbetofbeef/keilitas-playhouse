import { Link } from "@tanstack/react-router"
import { StaticImage } from "../../../core/components/images/Image"
import { Box } from "../../../core/components/containers/Box"
import { Paper } from "../../../core/components/surfaces/Paper"
import { TextOverlay } from "../../../core/components/overlays/TextOverlay"
import type { VariantDetail } from "@/models/processor"

interface PreviewProps {
  id: string
  title: string
  is_portrait: boolean
  config: VariantDetail
}

export function Preview(props: PreviewProps) {
  const { title, is_portrait, config, id } = props
  return (
    <Link
      to='/videos/$id'
      params={{ id }}
    >
      <Paper size='fit'>
        <Box
          flow='col'
          spacing={{ gapX: 0 }}
          justify='center'
          align='stretch'
        >
          <TextOverlay
            config={{
              varient: "overlay",
              size: "xs",
              align: "center",
              decorations: ["it"],
            }}
            text={title}
          >
            <StaticImage
              is_portrait={is_portrait}
              config={config}
            />
          </TextOverlay>
        </Box>
      </Paper>
    </Link>
  )
}
