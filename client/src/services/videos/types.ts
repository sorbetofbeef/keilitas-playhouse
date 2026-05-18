import type { VideoConfig } from "@/models/video"

interface UploadVideoResponse {
  [k: string]: string | Date
  id: string
  owner_id: string
  filename: string
  created_at: Date
  upload_url: string
}

interface UploadVideoRequestPayload {
  [k: string]: string
  title: string
  filename: string
  description: string
}

interface DeleteVideoRequestPayload {
  [k: string]: string
  id: string
}

interface DeleteVideoResponse {
  [k: string]: string
  id: string
}

interface UpdateVideoResponse {
  [k: string]: string | VideoConfig
  id: string
  config: VideoConfig
}

interface UpdateVideoRequestPayload {
  [k: string]: string
  id: string
  title: string
  description: string
}

interface FetchVideoRequest {
  [k: string]: string
  id: string
}

export type {
  DeleteVideoRequestPayload,
  DeleteVideoResponse,
  FetchVideoRequest,
  UpdateVideoRequestPayload,
  UpdateVideoResponse,
  UploadVideoRequestPayload,
  UploadVideoResponse,
}
