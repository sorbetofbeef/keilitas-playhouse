import type { BaseContainerProps } from "../../types"

export const FieldSet = ({
  children,
  flow = "col",
  align = "stretch",
  className = "",
}: Partial<BaseContainerProps>) => {
  const fieldSetFlow = {
    col: "sm:flex-col",
    row: "sm:flex-row sm:flex-wrap",
  }[flow]

  const justify = {
    start: "sm:justify-start sm:items-center",
    stretch: "sm:justify-evenly sm:items-stretch",
    center: "sm:justify-center sm:items-center",
    between: "sm:justify-center sm:items-center",
    evenly: "sm:justify-center sm:items-center",
    end: "sm:justify-end sm:items-end",
  }[align]

  return (
    <div
      className={`flex flex-col w-full justify-evenly items-stretch gap-y-5 flex-1 ${fieldSetFlow} ${justify} ${className}`}
    >
      {children}
    </div>
  )
}
