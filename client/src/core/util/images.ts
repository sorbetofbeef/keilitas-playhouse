function getDefaultImageSizes() {
  const sizes = {
    xl: { res: { x: 720, y: 1280 } },
    lg: { res: { x: 540, y: 960 } },
    md: { res: { x: 480, y: 854 } },
    sm: { res: { x: 360, y: 640 } },
    xs: { res: { x: 240, y: 426 } },
    thumbnail: { res: { x: 144, y: 256 } },
  }
  return sizes
}

export default getDefaultImageSizes
