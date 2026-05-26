import type { VariantDetail } from "@/models/processor"
import type { Shapes, VerticalAlignments } from "../../types"

export interface BaseImageProps {
  align: VerticalAlignments
  shape: Shapes
  zoom: boolean
  is_portrait: boolean
  config: VariantDetail
  local?: boolean
}
