import type {
  Activations,
  Align,
  Animations,
  BaseVarients,
  BorderSizes,
  Borders,
  Durations,
  Elevations,
  ExtendedVarients,
  Flow,
  GhostVarient,
  Justify,
  OverlayVarient,
  PositionOpts,
  Positions,
  Shapes,
  Sizes,
  Spacing,
  Steps,
  TextDecorations,
  TextSizes,
  Transitions,
  ZIndex,
} from "@/core/types"
import type { ThemeOpts } from "./theme"

type SetTransitionFn = (
  transition?: Transitions,
) => Record<string, Record<string, number>>
type SetShapeFn = (shape?: Shapes) => { borderRadius: string }
type SetGapFn = (gap?: Spacing) => string
type SetPaddingFn = (padding?: Spacing) => string
type SetAnimationFn = (
  activation?: Activations,
  animation?: Animations,
  step?: Steps,
  duration?: Durations,
) => { [k: string]: { [k: string]: [2 | 4 | 6 | 10, 0 | 2 | 4 | 6] } }
type SetBordersFn = (
  varient?: Varients,
  border?: Borders,
  size?: BorderSizes,
) => { colorScheme: string; border: string }
type SetColorSchemeFn = (
  varient?: BaseVarients | ExtendedVarients | GhostVarient | OverlayVarient,
) => string
type SetTextColorFn = (
  varient?: BaseVarients | ExtendedVarients | GhostVarient | OverlayVarient,
) => string
type SetTextSizeFn = (
  sizeMap: Record<TextSizes, string>,
  size?: TextSizes,
) => string
type SetShadowsFn = (
  varient?: Varients,
  elevation?: Elevations,
) => { colorScheme: string; elevation: string }
type SetJustificationFn = (justify?: Justify) => string
type SetAlignmentFn = (align?: Align) => string
type SetPositionFn = (
  position?: Positions,
  opts?: PositionOpts,
) => Record<string, PositionOpts>
type SetFlowFn = (flow?: Flow) => string
type SetSizeFn = (sizeMap: Record<Sizes, string>, size?: Sizes) => string
type SetZIndexFn = (index?: ZIndex) => string
type SetTextDecorationsFn = (decorations?: Array<TextDecorations>) => string

interface TargetConfig {
  [k: string]:
    | SetColorSchemeFn
    | SetBordersFn
    | SetTransitionFn
    | SetShadowsFn
    | SetPositionFn
    | SetJustificationFn
    | SetFlowFn
    | SetAlignmentFn
    | SetShapeFn
    | SetPaddingFn
    | SetGapFn
    | SetAnimationFn
    | SetSizeFn
    | SetTextSizeFn
    | SetTextDecorationsFn
    | SetTextColorFn
    | SetZIndexFn
    | undefined
  position?: SetPositionFn
  justify?: SetJustificationFn
  gap?: SetGapFn
  padding?: SetPaddingFn
  animate?: SetAnimationFn
  size?: SetSizeFn
  flow?: SetFlowFn
  align?: SetAlignmentFn
  colorScheme?: SetColorSchemeFn
  shadows?: SetShadowsFn
  borders?: SetBordersFn
  transition?: SetTransitionFn
  shape?: SetShapeFn
  textColor?: SetTextColorFn
  textDecorations?: SetTextDecorationsFn
  textSize?: SetTextSizeFn
  z?: SetZIndexFn
}

type WrapperParms = "position" | "animate" | "transition" | "z"
type ContainerParams = "justify" | "align" | "flow" | "gap"
type SurfaceParams =
  | "colorScheme"
  | "shape"
  | "shadows"
  | "borders"
  | "size"
  | "padding"
type TextParams = "textSize" | "textColor" | "textDecorations"
type TextInputParams =
  | "textSize"
  | "textColor"
  | "shape"
  | "shadows"
  | "borders"
  | "padding"
  | "gap"
type LabelParams = "textSize" | "textColor" | "textDecorations" | "transition"
type ImageParams = "shape" | "borders" | "shadows" | "align"
type ButtonParams =
  | "animate"
  | "borders"
  | "textSize"
  | "shadows"
  | "textColor"
  | "textDecorations"
  | "colorScheme"
  | "shape"

type ContainerTheme = Pick<ThemeOpts, ContainerParams>
type WrapperTheme = Pick<ThemeOpts, WrapperParms>
type SurfaceTheme = Pick<ThemeOpts, SurfaceParams>
type HeaderTheme = Pick<ThemeOpts, ContainerParams | TextParams>
type ContentTheme = Pick<ThemeOpts, ContainerParams | TextParams>
type FooterTheme = Pick<ThemeOpts, ContainerParams | TextParams>
type ButtonTheme = Pick<ThemeOpts, ButtonParams>
type ImageTheme = Pick<ThemeOpts, ImageParams>
type InputTheme = Pick<ThemeOpts, TextInputParams>
type LabelTheme = Pick<ThemeOpts, LabelParams>

type CoreTheme = {
  container: ContainerTheme
  wrapper: WrapperTheme
  surface: SurfaceTheme
  header: HeaderTheme
  content: ContentTheme
  footer: FooterTheme
  button: ButtonTheme
  image: ImageTheme
  input: InputTheme
  label: LabelTheme
}

type Varients = BaseVarients | ExtendedVarients | GhostVarient | OverlayVarient

export type {
  ButtonTheme,
  ContainerTheme,
  ContentTheme,
  CoreTheme,
  FooterTheme,
  HeaderTheme,
  ImageTheme,
  InputTheme,
  LabelTheme,
  SurfaceTheme,
  TargetConfig,
  Varients,
  WrapperTheme,
}
