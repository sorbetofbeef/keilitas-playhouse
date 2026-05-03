import { CaroselWrapper } from "./CaroselWrapper"
import { CaroselProvider } from "./context/CaroselProvider"
import CaroselImage from "./CaroselImage"

const Carosel = () => {
  return (
    <CaroselProvider>
      <CaroselWrapper>
        {(image) => (
          <CaroselImage
            key={image.id}
            config={image.image_config}
          />
        )}
      </CaroselWrapper>
    </CaroselProvider>
  )
}

export default Carosel
