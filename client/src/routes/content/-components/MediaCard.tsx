import EditMedia from "./EditMedia"
import { DeleteMedia } from "./DeleteMedia"
import type { ReactNode } from "react"
import { ImageTitleInfoCard } from "@/core/components/surfaces/Card"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { IconButton } from "@/core/components/buttons/Button"

export function MediaCard({
  media,
  config,
}: {
  media: { id: string; title: string; description: string }
  config: { alt: string; path: string; res: [number, number] }
  mutateVideos
}) {
  return (
    <ImageTitleInfoCard
      size='xs'
      key={media.id}
      content={{
        title: media.title,
        subTitle: undefined,
        contentConfig: config,
      }}
    >
      <ButtonGroup flow='row'>
        <EditMedia
          error={mutateError}
          status={updateStatus}
          media={{
            id: media.id,
            title: media.title,
            description: media.description,
          }}
          handleUpdate={updateFn}
        >
          {(openModal) => (
            <IconButton
              icon='edit'
              size='sm'
              varient='brand'
              onClick={openModal}
            />
          )}
        </EditMedia>
        <DeleteMedia
          error={mutateError}
          media={{ id: media.id, title: media.title }}
          handleDelete={deleteFn}
          status={deleteStatus}
        >
          {(openModal) => (
            <IconButton
              icon='delete'
              size='sm'
              varient='error'
              onClick={openModal}
            />
          )}
        </DeleteMedia>
      </ButtonGroup>
      {children}
    </ImageTitleInfoCard>
  )
}
