import { createServerFn } from "@tanstack/react-start"
import { createCompositeComponent } from "@tanstack/react-start/rsc"
import { Link } from "@tanstack/react-router"
import { Paper } from "../surfaces/Paper"
import { Box } from "../containers/Box"
import { TextOverlay } from "../overlays/TextOverlay"
import { StaticImage } from "../images/Image"
import type { VideoModel } from "@/models/video"
import { getFn } from "@/services/util/api"

export const getPreviews = createServerFn({ method: "GET" }).handler(
  async () => {
    const videos = await getFn<Array<VideoModel>>({
      queryKey: ["public", "videos"] as ReadonlyArray<string>,
    })
    console.log(videos)
    const src = await createCompositeComponent(() =>
      videos.map((video) => (
        <Link
          to='/videos/$id'
          params={{ id: video.id }}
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
                text={video.title}
              >
                <StaticImage
                  is_portrait={video.details.is_portrait}
                  config={video.previews[0].varients.thumbnail}
                />
              </TextOverlay>
            </Box>
          </Paper>
        </Link>
      )),
    )

    return src
  },
)
