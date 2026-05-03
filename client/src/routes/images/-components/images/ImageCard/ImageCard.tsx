import { ImageTitleCard } from "@/core/components/surfaces/Card"
import type { ImageModel } from "@/models/image"

interface ImageCardProps {
  image: ImageModel
}

export const ImageCard = ({ image }: ImageCardProps) => {
  return (
    <ImageTitleCard
      size='sm'
      isLink={true}
      to={`/images/${image.id}`}
      content={{
        title: image.title,
        subTitle: image.description,
        contentConfig: image.config.config?.sm,
      }}
    ></ImageTitleCard>
  )
}
