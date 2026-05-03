import { Squircle, SquircleDashed } from "lucide-react"
import { IconButton } from "../../buttons/Button"
import { useCarosel } from "./context/CaroselContext"

const CaroselNavigation = () => {
  const { images, index, prevImage, nextImage } = useCarosel()

  return (
    <div className='absolute bottom-0 inset-x-0 mx-auto flex flex-row justify-evenly items-center '>
      <IconButton
        icon='prev'
        buttonSize='sm'
        isSubmit={false}
        isReset={false}
        shadow='none'
        outline={false}
        varient='clearLight'
        onClick={(e) => prevImage(e)}
      />
      {images
        && images.map((image, i) => {
          if (i === index) {
            return (
              <Squircle
                key={image.id}
                size={24}
                className='stroke-surface-50 fill-surface-50'
              />
            )
          } else {
            return (
              <SquircleDashed
                size={24}
                className='stroke-surface-50 fill-surface-50'
                key={image.id}
              />
            )
          }
        })}

      <IconButton
        icon='next'
        shadow='none'
        isSubmit={false}
        isReset={false}
        buttonSize='sm'
        outline={false}
        varient='clearLight'
        onClick={(e) => nextImage(e)}
      />
    </div>
  )
}

export default CaroselNavigation
