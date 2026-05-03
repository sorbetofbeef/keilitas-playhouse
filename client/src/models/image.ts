import type { ImageSizes } from "@/core/types"

export interface ImageDetail {
  [k: string]: string | [number, number]
  alt: string
  path: string
  res: [number, number]
}

export interface ImageConfig {
  [k: string]: string | boolean | Record<ImageSizes, ImageDetail> | undefined
  is_portrait: boolean
  filename: string
  config?: Record<ImageSizes, ImageDetail>
}

export interface ImageModel {
  [k: string]: string | ImageConfig | undefined
  id?: string
  owner_id: string
  title: string
  description: string
  config: ImageConfig
  created_at?: string
  updated_at?: string
}
