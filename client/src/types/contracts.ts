import type {
  NotificationResponseData,
  ProcessImageEventData,
  ProcessVideoEventData,
} from "@/types/events"

export interface APIResponse<T = unknown> {
  data: T
  error?: ResponseError
}

export interface ServiceResponse<T> {
  ok: true
  data: T
}

export interface ServiceError {
  ok: false
  data: ResponseError
}

export interface ResponseError {
  data: string
  status: number
  statusText: string
}

export enum BackendEndpoints {
  REGISTER_USER = "POST /api/v1/register",
  LOGIN_USER = "POST /api/v1/login",
  LOGOUT_USER = "POST /api/v1/auth/logout",
  RENEW_ACCES_TOKEN = "POST /api/v1/renew",

  FETCH_USERS = "/api/v1/users",
  FETCH_USER_BY_ID = "/api/v1/users/{id}",

  FETCH_IMAGES = "/api/v1/images",
  FETCH_IMAGE_BY_ID = "/api/v1/images/{image_id}",

  FETCH_USER_IMAGES = "/api/v1/auth/user/images",
  UPLOAD_IMAGE_CONTENT = "POST /api/v1/auth/user/images",
  DELETE_IMAGE_CONTENT = "DELETE /api/v1/auth/user/images",
  UPDATE_IMAGE_CONTENT = "PUT /api/v1/auth/user/images/{image_id}",

  FETCH_COMMENTS_BY_IMAGE_ID = "/api/v1/images/{image_id}/comments",

  FETCH_VIDEOS = "/api/v1/videos",
  FETCH_VIDEO_BY_ID = "/api/v1/videos/{video_id}",

  FETCH_USER_VIDEOS = "/api/v1/auth/user/videos",
  UPLOAD_VIDEO_CONTENT = "POST /api/v1/auth/user/videos",
  DELETE_VIDEO_CONTENT = "DELETE /api/v1/auth/user/videos",
  UPDATE_VIDEO_CONTENT = "PUT /api/v1/auth/user/videos/{video_id}",

  FETCH_COMMENTS_BY_VIDEO_ID = "/api/v1/videos/{video_id}/comments",
  FETCH_USER_COMMENTS = "/api/v1/auth/users/{user_id}/comments",

  CREATE_COMMENT = "POST /api/v1/auth/images/{image_id}/comment",
  CREATE_REPLY = "POST /api/v1/auth/images/{image_id}/comment/{comment_id}",

  UPDATE_COMMENT = "PUT /api/v1/auth/comment/{comment_id}",
  DELETE_COMMENT = "DELETE /api/v1/auth/comment/{comment_id}",

  FETCH_AUTH_USER = "/api/v1/auth/user",
  UPDATE_USER_PROFILE = "PUT /api/v1/auth/user",

  WS_EVENTS = "/events",
  WS_PROCESS_IMAGE = "/process/image",
  WS_PROCESS_VIDEO = "/process/video",
}

export enum ServerEvents {
  ProcessorCmdProcessImage = "processor.cmd.process_image",
  ProcessorCmdProcessAvatar = "processor.cmd.process_avatar",
  VidProcessorCmdProcessVideo = "video-processor.cmd.process_video",

  UserEventCreated = "user.event.created",
  UserEventUpdated = "user.event.updated",
  UserEventLoggedIn = "user.event.logged_in",

  ImageEventCreated = "image.event.created",
  ImageEventUpdated = "image.event.updated",

  VideoEventCreated = "video.event.created",
  VideoEventUpdated = "video.event.updated",
}

// Messages sent from the server to the client via the websocket
export type ServerWsMessage = NotifyUserEvent

// Messages sent from the client to the server via the websocket
export type ClientWsMessage = ProcessImageRequest | ProcessVideoRequest

interface ProcessVideoRequest {
  type: ServerEvents.VidProcessorCmdProcessVideo
  data: ProcessVideoEventData
}

interface ProcessImageRequest {
  type:
    | ServerEvents.ProcessorCmdProcessImage
    | ServerEvents.ProcessorCmdProcessAvatar
  data: ProcessImageEventData
}

interface NotifyUserEvent {
  type:
    | ServerEvents.ImageEventCreated
    | ServerEvents.ImageEventUpdated
    | ServerEvents.VideoEventCreated
    | ServerEvents.VideoEventUpdated
    | ServerEvents.UserEventCreated
    | ServerEvents.UserEventUpdated
    | ServerEvents.UserEventLoggedIn
  data: NotificationResponseData
}

export function isValidUserEvent(event: string): event is ServerEvents {
  return Object.values(ServerEvents).includes(event as ServerEvents)
}

export function isValidWsMessage(
  message: ServerWsMessage,
): message is ServerWsMessage {
  return isValidUserEvent(message.type)
}
