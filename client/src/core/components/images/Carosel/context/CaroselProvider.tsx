import { useEffect, useState } from "react"
import { CaroselContext } from "./CaroselContext"
import { getImages } from "../../../../api/api"

export const CaroselProvider = ({ children }) => {
  const [index, setIndex] = useState(0)
  const [images, setImages] = useState(null)

  useEffect(() => {
    const fetchImages = async () => {
      const data = await getImages()
      return data
    }

    fetchImages()
      .then((data) => setImages([...data]))
      .catch((error) => console.error(error))
  }, [])

  const nextImage = (e) => {
    e.preventDefault()
    const nextIndex = index + 1
    if (images) {
      if (nextIndex === images.length) {
        setIndex(0)
      } else {
        setIndex((prev) => prev + 1)
      }
    }
  }

  const prevImage = (e) => {
    e.preventDefault()
    const prevIndex = index - 1
    if (images) {
      if (prevIndex === 0) {
        setIndex(images.length - 1)
      } else {
        setIndex((prev) => prev - 1)
      }
    }
  }

  const values = {
    index: index,
    images: images,
    imageCount: images?.length ?? 0,
    prevImage,
    nextImage,
  }

  return (
    <CaroselContext.Provider value={values}>{children}</CaroselContext.Provider>
  )
}
