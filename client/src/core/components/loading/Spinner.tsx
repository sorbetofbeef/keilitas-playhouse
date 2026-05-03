import circle from "@/assets/spinner/svg/spinner.svg"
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
    "3xl": "size-36",
    "2xl": "size-32",
    xl: "size-28",
    lg: "size-24",
    md: "size-20",
    sm: "size-16",
    xs: "size-12",
    "2xs": "size-8",
  }[size ?? "md"]

  return (
    <div
      className={`inline-block animate-spin px-3 transition ${
        (show ?? true)
          ? `opacity-100 duration-500 ${wait ?? "delay-300"}`
          : "duration-500 opacity-0 delay-0"
      }`}
    >
      <img
        src={circle}
        className={`p-1 ${spinnerSize}`}
        alt='spinner'
      />
    </div>
  )
}
