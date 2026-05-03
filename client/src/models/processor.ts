import type { ImageSizes } from "@/core/types"
import type { ImageDetail } from "./image"

export interface ProcessImageModel {
  [k: string]: string | boolean | Record<ImageSizes, ImageDetail> | undefined
  id?: string
  owner_id: string
  filename: string
  is_portrait: boolean
  config: Record<ImageSizes, ImageDetail>
}
