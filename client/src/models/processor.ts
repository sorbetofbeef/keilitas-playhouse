import type { ImageSizes, VideoSizes } from "@/core/types"

export interface VariantDetail {
  [k: string]: string | [number, number]
  alt: string
  path: string
  res: [number, number]
}

export interface Details {
  [k: string]:
    | string
    | boolean
    | Record<ImageSizes | VideoSizes | "thumbnail", VariantDetail>
  filename: string
  is_portrait: boolean
  varients: Record<VideoSizes | ImageSizes, VariantDetail>
}

export interface ProcessImageModel {
  [k: string]: string | boolean | Details
  id: string
  owner_id: string
  details: Details
}

export interface ProcessVideoModel {
  [k: string]: string | Details | Array<Details>
  id: string
  owner_id: string
  previews: Array<Details>
  details: Details
}
