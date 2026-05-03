import type { ImageDetail } from "@/models/image"
import type { Shapes, VerticalAlignments } from "../../types"

export interface BaseImageProps {
  align: VerticalAlignments
  shape: Shapes
  zoom: boolean
  config: ImageDetail
  local?: boolean
}
