import type { TextSizes } from "../../types"

export function Spinner({
  show,
  wait,
  size,
}: {
  show?: boolean
  wait?: `delay-${number}`
  size?: TextSizes
}) {
  const spinnerSize = {
    "3xl": "text-5xl sm:text-7xl md:text-9xl",
    "2xl": "text-4xl sm:text-5xl md:text-7xl",
    xl: "text-4xl sm:text-5xl md:text-6xl",
    lg: "text-3xl sm:text-3xl md:text-5xl",
    md: "text-3xl sm:text-3xl md:text-4xl",
    sm: "text-2xl sm:text-2xl md:text-3xl",
    xs: "text-xl sm:text-2xl md:text-2xl",
    "2xs": "text-xl sm:text-xl md:text-xl",
  }[size ?? "md"]

  return (
    <div
      className={`inline-block animate-spin px-3 transition ${spinnerSize} ${
        (show ?? true)
          ? `opacity-100 duration-500 ${wait ?? "delay-300"}`
          : "duration-500 opacity-0 delay-0"
      }`}
    >
      ⍥
    </div>
  )
}
