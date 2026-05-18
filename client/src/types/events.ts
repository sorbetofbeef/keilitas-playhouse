import type { ToastLevel } from "@/core/components/notifications/Toast/Toast.types"
import type { ContentType, ImageAnchor } from "@/core/types"

type ProcessorStatus = "failed" | "complete" | "undefined"

export interface ProcessorResponseData {
  owner_id: string
  status: ProcessorStatus
  level: ToastLevel
  message: string
}

export interface NotificationResponseData {
  owner_id: string
  level: string
  message: string
}

export interface ProcessAvatarEventData {
  is_portrait: boolean
  owner_id: string
  alt: string
  anchor: ImageAnchor
  filename: string
}

export interface ProcessVideoEventData {
  id: string
  is_portrait: boolean
  owner_id: string
  alt: string
  filename: string
  content_type: ContentType
}

export interface ProcessImageEventData {
  id: string
  is_portrait: boolean
  owner_id: string
  alt: string
  filename: string
  content_type: ContentType
  anchor: ImageAnchor
}
