import { createContext, use } from "react"
import type { GridProps, SpacingValue } from "../../../types"
import { useGrid } from "./useGrid"

interface GridContext {
  spacing: SpacingValue
  sizes:
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | null
}

const GridComponentContext = createContext<GridContext | null>(null)

const Grid = ({
  children,
  className = "",
  dx = [1, 1],
  align = "center",
  flow = "col",
  spacing = 4,
}: Partial<GridProps>) => {
  const gridFlow = {
    col: "sm:flex-col",
    row: "sm:flex-row sm:flex-wrap",
  }[flow]

  const gapX = {
    10: "sm:gap-x-15",
    8: "sm:gap-x-12",
    6: "sm:gap-x-9",
    4: "sm:gap-x-6",
    2: "sm:gap-x-3",
    0: "sm:gap-x-1",
  }[spacing]

  const gapY = {
    10: "sm:gap-y-5",
    8: "sm:gap-y-4",
    6: "sm:gap-y-3",
    4: "sm:gap-y-2",
    2: "sm:gap-y-1",
    0: "sm:gap-y-0.5",
  }[spacing]

  const justify = {
    start: "sm:justify-start sm:items-center",
    stretch: "sm:justify-center sm:items-stretch",
    center: "sm:justify-center sm:items-center",
    evenly: "sm:justify-evenly sm:items-center",
    between: "sm:justify-between sm:items-stretch",
    end: "sm:justify-end sm:items-end",
  }[align]

  const { dimensions, childDimensions, errors } = useGrid(dx)

  const values = {
    spacing: spacing,
    sizes: childDimensions,
  }

  if (errors.length > 0) {
    return (
      <div className='mx-auto w-full px-4 relative top-100'>
        <h2 className='text-error-text text-6xl'>ERRORS</h2>
        {errors.map((err) => (
          <p
            key={err}
            className='text-error text-center text-xl'
          >
            {err}
          </p>
        ))}
      </div>
    )
  }

  const cx = `${dimensions} ${gapX} ${gapY} ${justify} ${gridFlow} ${className ?? ""}`

  return <GridComponentContext value={values}>{children}</GridComponentContext>
}

const useGridContext = () => {
  return use(GridComponentContext)
}

export type { GridContext }
export { Grid, GridComponentContext, useGridContext }
