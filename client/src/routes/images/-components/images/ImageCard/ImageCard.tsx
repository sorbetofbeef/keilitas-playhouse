import type { ImageModel } from "@/models/image"
import { ImageTitleCard } from "@/core/components/surfaces/Card"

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
        contentConfig: image.details.varients?.sm,
      }}
    ></ImageTitleCard>
  )
}
