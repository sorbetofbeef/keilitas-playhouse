import { motion } from "motion/react"
import type { BaseImageProps } from "./Image.types"

export const StaticImage = (props: Partial<BaseImageProps>) => {
  const {
    config,
    is_portrait = true,
    local = false,
    align = "middle",
    shape = "none",
    zoom = false,
  } = props
  const imageConfig = config ? config : null

  const imageShape = {
    rounded: "var(rounded-xl)",
    circle: "var(rounded-full)",
    square: "var(rounded-sm)",
    none: "",
  }[shape]

  const objectPosition = {
    top: "object-top",
    middle: "object-center",
    bottom: "object-bottom",
  }[align]

  const whileHover = {
    scale: 1.2,
    translateX: "-1rem",
    translateY: "-2rem",
    transition: {
      stiffness: 100,
      duration: 5,
    },
  }
  const transition = {
    duration: 1.5,
  }

  const imageURL =
    imageConfig ?
      local === false ?
        `https://storage.googleapis.com/keilitas_playhouse/${imageConfig.path}`
      : imageConfig.path
    : undefined

  return imageConfig ?
      <motion.img
        whileHover={zoom ? whileHover : undefined}
        transition={zoom ? transition : undefined}
        src={imageURL}
        alt={imageConfig.alt}
        width={is_portrait ? imageConfig.res[1] : imageConfig.res[0]}
        height={is_portrait ? imageConfig.res[0] : imageConfig.res[1]}
        style={{
          borderRadius: imageShape,
        }}
        className={`h-full object-cover  ${local ? "animate-spin" : ""} ${objectPosition}`}
      />
    : null
}
