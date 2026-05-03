import { useState } from "react"
import type { GridDimensions } from "../../../types"

export const useGrid = (dx: GridDimensions) => {
  const [dimensions, setDimensions] = useState("lg:grid-cols-1")
  const [childDimensions, setChildDimensions] = useState<
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | null
  >(null)
  const [errors, setErrors] = useState<string[]>([])

  let i = 0
  let totalSize = 0
  const cdx = new Map<number, string>()
  for (const size of dx) {
    i += 1
    totalSize += size
    if (i === dx.length) {
      switch (totalSize) {
        case 2:
          setDimensions("lg:grid-cols-2")
          break
        case 3:
          setDimensions("lg:grid-cols-3")
          break
        case 4:
          setDimensions("lg:grid-cols-4")
          break
        default:
          setErrors((prev) => [...prev, "Error: Invalid grid dimensions"])
      }
    }

    switch (size) {
      case 1:
        cdx.set(i, "lg:col-span-1")
        break
      case 2:
        cdx.set(i, "lg:col-span-2")
        break
      case 3:
        cdx.set(i, "lg:col-span-3")
        break
      default:
        setErrors((prev) => [...prev, "Error: Invalid size in tuple"])
        break
    }
  }

  switch (dx.length) {
    case 2: {
      const one = cdx.get(1)
      const two = cdx.get(2)
      if (!!one && !!two) {
        setChildDimensions([one, two])
      } else {
        setErrors((prev) => [
          ...prev,
          "Error: undefined set to a child dimension",
        ])
      }
      break
    }
    case 3: {
      const one = cdx.get(1)
      const two = cdx.get(2)
      const three = cdx.get(3)
      if (!!one && !!two && !!three) {
        setChildDimensions([one, two, three])
      } else {
        setErrors((prev) => [
          ...prev,
          "Error: undefined set to a child dimension",
        ])
      }
      break
    }
    case 4: {
      const one = cdx.get(1)
      const two = cdx.get(2)
      const three = cdx.get(3)
      const four = cdx.get(4)
      if (!!one && !!two && !!three && !!four) {
        setChildDimensions([one, two, three, four])
      } else {
        setErrors((prev) => [
          ...prev,
          "Error: undefined set to a child dimension",
        ])
      }
      break
    }
    default:
      setErrors((prev) => [...prev, "Error: Invalid length of dimensions"])
  }

  return {
    dimensions: dimensions,
    childDimensions: childDimensions,
    errors: errors,
  }
}
