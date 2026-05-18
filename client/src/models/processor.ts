import type { ImageSizes, VideoSizes } from "@/core/types"

export interface VariantDetail {
  [k: string]: string | [number, number]
  alt: string
  path: string
  res: [number, number]
}

export interface Preview {
  [k: string]: string | boolean | Record<"thumbnail", VariantDetail>
  filename: string
  is_portrait: boolean
  varients: Record<"thumbnail", VariantDetail>
}

export interface Details {
  [k: string]: string | boolean | Record<ImageSizes | VideoSizes, VariantDetail>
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
  [k: string]: string | Details | Array<Preview>
  id: string
  owner_id: string
  previews: Array<Preview>
  details: Details
}
