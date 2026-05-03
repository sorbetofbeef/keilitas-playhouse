const headingSizeMap = {
  "3xl": "text-5xl sm:text-7xl md:text-9xl font-black",
  "2xl": "text-4xl sm:text-5xl md:text-7xl font-black",
  xl: "text-4xl sm:text-5xl md:text-6xl font-black",
  lg: "text-3xl sm:text-3xl md:text-5xl font-extrabold",
  md: "text-3xl sm:text-3xl md:text-4xl font-bold",
  sm: "text-2xl sm:text-2xl md:text-3xl font-bold",
  xs: "text-xl sm:text-2xl md:text-2xl font-bold",
  "2xs": "text-xl sm:text-xl md:text-xl font-bold",
}

const subHeadingSizeMap = {
  "3xl": "text-5xl",
  "2xl": "text-4xl",
  xl: "text-3xl",
  lg: "text-2xl",
  md: "text-xl",
  sm: "text-lg",
  xs: "text-base",
  "2xs": "text-sm",
}

const textSizeMap = {
  "3xl": "text-4xl",
  "2xl": "text-3xl",
  xl: "text-2xl",
  lg: "text-xl",
  md: "text-lg",
  sm: "text-base",
  xs: "text-sm",
  "2xs": "text-xs",
}

const buttonSizeMap = {
  "3xl": "text-3xl py-3 px-7",
  "2xl": "text-2xl py-3 px-6",
  xl: "text-xl py-2 px-5",
  lg: "text-lg py-2 px-4",
  md: "text-base py-1 px-3",
  sm: "text-sm py-1 px-2",
  xs: "text-xs py-0.5 px-1",
  "2xs": "text-2xs py-0.5 px-0.5",
}

export { buttonSizeMap, headingSizeMap, subHeadingSizeMap, textSizeMap }
