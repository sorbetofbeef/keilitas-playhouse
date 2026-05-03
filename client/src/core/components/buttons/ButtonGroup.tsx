import type { BaseContainerProps } from "../../types"

export const ButtonGroup = ({
  children,
  flow = "row",
  align = "center",
  justify = "center",
  className = "",
  sx = {},
}: Partial<
  Pick<
    BaseContainerProps,
    "sx" | "align" | "justify" | "flow" | "children" | "className"
  >
>) => {
  const direction = {
    col: "flex-col gap-y-2 justify-start items-center sm:gap-y-10",
    row: "flex-row gap-x-2 justify-center items-stretch sm:gap-x-10",
  }[flow]

  const alignment = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  }[align]

  const justification = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    evenly: "justify-evenly",
    between: "justify-between",
  }[justify]

  return (
    <div
      style={{ ...sx }}
      className={`flex flex-1 min-w-max ${direction} ${justification} ${alignment} ${className}`}
    >
      {children}
    </div>
  )
}
