import type { Details } from "./processor"

export interface VideoModel {
  [k: string]: string | Array<Details> | Details | undefined
  id: string
  owner_id: string
  title: string
  description: string
  previews: Array<Details>
  details: Details
  created_at: string
  updated_at: string
}
