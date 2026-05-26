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

export type BaseVarients = "primary" | "secondary" | "brand"
export type OutlineVarient = "outline"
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

export type SpacingValue = 0 | 2 | 4 | 6 | 8 | 10 | "auto"
export type SpacingName =
  | "pX"
  | "pY"
  | "mX"
  | "mY"
  | "gapX"
  | "gapY"
  | "insetX"
  | "insetY"

export type Spacing = Record<SpacingName, SpacingValue | undefined>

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

export type BaseSizes = "lg" | "md" | "sm"
export type Sizes = "xl" | BaseSizes | "xs"
export type ThumbnailSize = "thumbnail"
export type ImageSizes = Sizes | ThumbnailSize
export type VideoSizes = "main" | "high" | "low"
export type TextSizes = "3xl" | "2xl" | Sizes | "2xs"

export type HeadingTags = "h1" | "h2" | "h3" | "h4"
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
  | "z-100"
  | "z-200"
  | "z-300"
  | "z-400"
  | "z-500"
  | "z-600"
  | "z-700"
  | "z-800"
  | "z-900"
  | "z-1100"
  | "z-1200"
  | "z-1300"
  | "z-1400"
  | "z-1500"
  | "z-1600"
  | "z-1700"
  | "z-1800"
  | "z-1900"
  | "z-2000"
  | "z-2100"
  | "z-2200"
  | "z-2300"
  | "z-2400"
  | "z-2500"
  | "z-2600"
  | "z-2700"
  | "z-2800"
  | "z-2900"
  | "z-3000"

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
  styles: CSSProperties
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
  position: Positions
  placement: PositionOpts
  flow: Flow
  spacing: Partial<Spacing>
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
  varient:
    | ExtendedVarients
    | BaseVarients
    | GhostVarient
    | OverlayVarient
    | OutlineVarient
  align: Align
  size: TextSizes
  decorations: Array<TextDecorations>
}

export interface BaseButtonProps {
  sx: CSSProperties
  className: string
  size: BaseSizes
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
