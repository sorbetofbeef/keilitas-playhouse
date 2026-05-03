import CaroselNavigation from "./CaroselNavigation"
import { useCarosel } from "./context/CaroselContext"

export const CaroselWrapper = ({ children, size }) => {
  const { images, index } = useCarosel()

  const caroselSize = {
    lg: "max-w-full min-h-max",
  }[size]

  return (
    <div className={`mx-auto relative ${caroselSize}`}>
      {images
        && images.map((image) => {
          if (image.id === images[index].id) {
            return children(image)
          }
        })}
      <CaroselNavigation />
    </div>
  )
}
