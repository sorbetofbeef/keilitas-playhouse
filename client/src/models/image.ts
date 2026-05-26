import type { Details } from "./processor"

export interface ImageModel {
  [k: string]: string | Details
  id: string
  owner_id: string
  title: string
  description: string
  details: Details
  created_at: string
  updated_at: string
}
