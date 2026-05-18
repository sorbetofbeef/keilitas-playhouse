import type { ImageModel } from "@/models/image"
import type { VideoModel } from "@/models/video"
import spinner from "@/assets/spinner/svg/spinner.svg"
import { IconButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { ImageTitleInfoCard } from "@/core/components/surfaces/Card"

export const PendingMedia = ({ media }: { media: ImageModel | VideoModel }) => {
  return (
    <ImageTitleInfoCard
      size='xs'
      key={media.id}
      local={true}
      content={{
        title: media.title,
        subTitle: undefined,
        contentConfig: { path: spinner, alt: "spinner", res: [150, 150] },
      }}
    >
      <ButtonGroup flow='row'>
        <IconButton
          icon='edit'
          size='sm'
          isDisabled={true}
          varient='primary'
        />
        <IconButton
          icon='delete'
          size='sm'
          isDisabled={true}
          varient='primary'
        />
      </ButtonGroup>
    </ImageTitleInfoCard>
  )
}
