import type { ImageSizes } from "@/core/types"
import type { VariantDetail } from "./processor"

export interface ImageConfig {
  [k: string]: string | boolean | Record<ImageSizes, VariantDetail> | undefined
  is_portrait: boolean
  filename: string
  varients?: Record<ImageSizes, VariantDetail>
}

export interface ImageModel {
  [k: string]: string | ImageConfig
  id: string
  owner_id: string
  title: string
  description: string
  details: ImageConfig
  created_at: string
  updated_at: string
}
