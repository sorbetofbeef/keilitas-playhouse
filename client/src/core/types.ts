import type {
  CSSProperties,
  ChangeEvent,
  EventHandler,
  ReactNode,
  SyntheticEvent,
} from "react"

export type Positions = "absolute" | "relative" | "fixed" | "static" | "sticky"
export type Justify = "start" | "center" | "evenly" | "between" | "end"
export type Align = "start" | "center" | "end" | "stretch"
type ButtonType = "reset" | "submit" | "button"
export interface PositionOpts {
  top?: number
  bottom?: number
  left?: number
  right?: number
}

enum PositionNames {
  ABSOLUTE = "absolute",
  RELATIVE = "relative",
  FIXED = "fixed",
  STATIC = "static",
  STICKY = "sticky",
}

type PositionMap = {
  [k: string]: Positions
  absolute: PositionNames.ABSOLUTE
  relative: PositionNames.RELATIVE
  fixed: PositionNames.FIXED
  static: PositionNames.STATIC
  sticky: PositionNames.STICKY
}

export type Position =
  | { [PositionNames.ABSOLUTE]: PositionOpts }
  | { [PositionNames.RELATIVE]: PositionOpts }
  | { [PositionNames.FIXED]: PositionOpts }
  | { [PositionNames.STATIC]: PositionOpts }
  | { [PositionNames.STICKY]: PositionOpts }
  | { [PositionNames.RELATIVE]: PositionOpts }

export type BaseVarients = "primary" | "secondary" | "outline"
export type ExtendedVarients = "success" | "error"
export type GhostVarient = "transparent"
export type OverlayVarient = "overlay"
export enum VarientNames {
  BASE = "base",
  EXTENDED = "extended",
  GHOST = "ghost",
  OVERLAY = "overlay",
}

type VarientMap =
  | Record<VarientNames.BASE, BaseVarients>
  | Record<VarientNames.EXTENDED, ExtendedVarients>
  | Record<VarientNames.GHOST, GhostVarient>
  | Record<VarientNames.OVERLAY, OverlayVarient>

export function getVarientType(
  varient: ExtendedVarients | BaseVarients | GhostVarient | OverlayVarient,
): VarientNames | undefined {
  const baseVarients = [
    "primary",
    "secondary",
    "outline",
  ] as Array<BaseVarients>
  const extendedVarients = ["success", "error"] as Array<ExtendedVarients>
  const ghostVarient = "transparent"
  const overlayVarient = "overlay"
  const base = baseVarients.find((v) => v === varient)
  const extended = extendedVarients.find((v) => v === varient)
  const ghost = ghostVarient === varient ? varient : undefined
  const overlay = overlayVarient === varient ? varient : undefined
  const varients = [base, extended, ghost, overlay]
  const type = varients.find((v) => v !== undefined)
  if (type) {
    return type as VarientNames
  } else {
    return undefined
  }
}

export type Borders = "outline" | "border" | "ring" | "none"
export type BorderSizes = 1 | 2 | 4

export type Elevations = 6 | 4 | 2 | "inset" | "flat"

export type Spacing = 0 | 2 | 4 | 6 | 8 | 10
export type Shapes = "rounded" | "circle" | "square" | "none"
export type TextDecorations =
  | "it"
  | "ul"
  | "ol"
  | "st"
  | "bl"
  | "eb"
  | "bd"
  | "sb"
export type Flow = "col" | "row"
export type VerticalAlignments = "top" | "middle" | "bottom"

export type Sizes = "xl" | "lg" | "md" | "sm" | "xs"
export type ImageSizes = Sizes | "thumbnail"
export type VideoSizes = "main" | "high" | "low"
export type TextSizes = "3xl" | "2xl" | Sizes | "2xs"

export type TextVarients = BaseVarients | OverlayVarient | ExtendedVarients
export type Icons =
  | "delete"
  | "edit"
  | "search"
  | "close"
  | "ok"
  | "mail"
  | "blockUser"
  | "addUser"
  | "next"
  | "prev"
  | "menu"
  | "up"
  | "down"
  | "upload"
export type Animations =
  | "spin"
  | "bounce"
  | "scale"
  | "wiggle"
  | "underline"
  | "press"
export type Activations = "none" | "hover" | "tap" | "focus" | "blur" | "mount"
export type Steps = 2 | 4 | 6 | 10
export type Durations = 2 | 4 | 6 | 0
export type Transitions =
  | "none"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "fade"
  | "scale"
export type ContainerTypes = "normal" | "inline" | "max-width"
export type GridChildSizes = 1 | 2 | 3
export type GridDimensions =
  | [GridChildSizes, GridChildSizes]
  | [GridChildSizes, GridChildSizes, GridChildSizes]
  | [GridChildSizes, GridChildSizes, GridChildSizes, GridChildSizes]
export type ZIndex =
  | "100"
  | "200"
  | "300"
  | "400"
  | "500"
  | "600"
  | "700"
  | "800"
  | "900"
  | "1100"
  | "1200"
  | "1300"
  | "1400"
  | "1500"
  | "1600"
  | "1700"
  | "1800"
  | "1900"
  | "2000"
  | "2100"
  | "2200"
  | "2300"
  | "2400"
  | "2500"
  | "2600"
  | "2700"
  | "2800"
  | "2900"
  | "3000"

export enum ImageAnchor {
  CENTER = "CENTER",
  TOP = "TOP",
  TOP_RIGHT = "TOP_RIGHT",
  RIGHT = "RIGHT",
  BOTTOM_RIGHT = "BOTTOM_RIGHT",
  BOTTOM = "BOTTOM",
  BOTTOM_LEFT = "BOTTOM_LEFT",
  LEFT = "LEFT",
  TOP_LEFT = "TOP_LEFT",
}

export enum ContentType {
  AVATAR = "AVATAR",
  ALBUM = "ALBUM",
  FAVORITES = "FAVORITES",
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
}

interface BaseProps {
  sx: CSSProperties
  children: ReactNode
  className: string
  container?: string
}

// BaseProps
// sx: CSSProperties
// children: ReactNode
// className: string
export interface BaseComponentProps extends BaseProps {
  varient: BaseVarients
  size: Sizes
}

// BaseProps
// sx: CSSProperties
// children: ReactNode
// className: string
// position: Position
export interface BaseContainerProps extends BaseProps {
  align: Align
  justify: Justify
  position: { [k: string]: PositionOpts | undefined }
  flow: Flow
  spacing: Spacing
}

export interface QueryProps {
  query: string
  children: ReactNode
  name?: string
}

// BaseContainerProps
// sx: CSSProperties
// flow: Flow
// children: ReactNode
// className: string
// align: Align
// spacing: Spacing
export interface GridProps extends BaseContainerProps {
  dx: GridDimensions
}

// BaseProps
// sx: CSSProperties
// children: ReactNode
// className: string
export interface BaseTypographyProps extends BaseProps {
  varient: ExtendedVarients | BaseVarients | GhostVarient | OverlayVarient
  align: Align
  size: TextSizes
  decoration: Array<TextDecorations>
}

export interface BaseButtonProps {
  sx: CSSProperties
  className: string
  size: TextSizes
  spacing: Spacing
  type: ButtonType
  varient: BaseVarients | ExtendedVarients | GhostVarient
  isLayout: boolean
  isDisabled: boolean
  formID: string
  onClick?: EventHandler<SyntheticEvent<HTMLButtonElement>>
  animate?: boolean
  whileHover?: boolean
}

export interface BaseInputConfig {
  id: number
  name: string
  errorText?: string
  defaultValue?: string
  type?: string
  rows?: number
  cols?: number
}

export interface InputOptions {
  id: string
  key: number
  name: string
  label: string
  type?: string
  rows?: number
  defaultValue?: string
  columns?: number
  errorText?: string
  isTextArea: boolean
}

export interface FileInputOptions {
  key: number
  name: string
  label: string
  type: string
  file?: string
  onChange?: (e: ChangeEvent<HTMLInputElement, Element>) => void
  errorText?: string
}

export type ImageMIMETypes =
  | "image/jpeg"
  | "image/svg+xml"
  | "image/png"
  | "image/gif"
  | "image/apng"
  | "image/webp"

export type VideoMIMETypes =
  | "video/mp4"
  | "video/webm"
  | "video/ogg"
  | "video/quicktime"
  | "video/x-ms-wmv"
  | "video/x-msvideo"
  | "video/3gpp"
  | "video/mpeg"

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | ""
