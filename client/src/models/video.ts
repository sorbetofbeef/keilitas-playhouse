import type { VideoSizes } from "@/core/types"
import type { VariantDetail } from "./processor"

export interface VideoConfig {
  [k: string]: string | boolean | Record<VideoSizes, VariantDetail> | undefined
  is_portrait: boolean
  filename: string
  varients?: Record<VideoSizes, VariantDetail>
}

export interface ThumbnailConfig {
  [k: string]: string | boolean | Record<"thumbnail", VariantDetail>
  is_portrait: boolean
  filename: string
  varients: Record<"thumbnail", VariantDetail>
}

export interface VideoModel {
  [k: string]: string | Array<ThumbnailConfig> | VideoConfig | undefined
  id: string
  owner_id: string
  title: string
  description: string
  previews?: Array<ThumbnailConfig>
  video_details: VideoConfig
  created_at: string
  updated_at: string
}
