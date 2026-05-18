import { z } from "zod"

export const IMAGE_SIZE_LIMIT = 10 * 1024 * 1024
export const VIDEO_SIZE_LIMIT = 5 * 1024 * 1024 * 1024

// Image Name
export const IMAGE_NAME_SCHEMA = z
  .string()
  .refine((fn) => /[\w-]+\.(png|gif|jpe?g)/.test(fn))

// Image Schema
export const IMAGE_SCHEMA = z
  .file()
  .mime(["image/png", "image/jpeg", "image/jpg", "image/gif"], {
    error: "Invalid image file type",
  })
  .max(IMAGE_SIZE_LIMIT, {
    error: "File size should not exceed 10MB",
  })

// Video Schema
export const VIDEO_SCHEMA = z
  .file()
  .mime(
    ["video/mp4", "video/quicktime", "video/mpeg", "video/webm", "video/oog"],
    { error: "Invalid video file type" },
  )
  .max(VIDEO_SIZE_LIMIT, {
    error: "File size should not exceed 5GB",
  })

export const VIDEO_NAME_SCHEMA = z
  .string()
  .refine((fn) => /[\w-]+\.(mp4|mov|mpeg|oog|webm)/.test(fn))
