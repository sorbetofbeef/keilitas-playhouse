import type { ImageConfig } from '@/models/image'

interface UploadImageResponse {
  [k: string]: string | Date
  id: string
  owner_id: string
  filename: string
  created_at: Date
  upload_url: string
}

interface UploadImageRequestPayload {
  [k: string]: string
  title: string
  filename: string
  description: string
}

interface DeleteImageRequestPayload {
  [k: string]: string
  id: string
}

interface DeleteImageResponse {
  [k: string]: string
  id: string
}

interface UpdateImageResponse {
  [k: string]: string | ImageConfig
  id: string
  config: ImageConfig
}

interface UpdateImageRequestPayload {
  [k: string]: string
  id: string
  title: string
  description: string
}

interface FetchImageRequest {
  [k: string]: string
  id: string
}

export type {
  DeleteImageRequestPayload,
  DeleteImageResponse,
  FetchImageRequest,
  UpdateImageRequestPayload,
  UpdateImageResponse,
  UploadImageRequestPayload,
  UploadImageResponse,
}
