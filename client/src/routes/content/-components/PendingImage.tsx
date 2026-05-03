import spinner from "@/assets/spinner/svg/spinner.svg"
import { IconButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { ImageTitleInfoCard } from "@/core/components/surfaces/Card"
import type { ImageModel } from "@/models/image"

export const PendingImage = ({ image }: { image: ImageModel }) => {
  return (
    <ImageTitleInfoCard
      size='xs'
      key={image.id}
      local={true}
      content={{
        title: image.title,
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
