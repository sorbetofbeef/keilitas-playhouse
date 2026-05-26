import type {
  Align,
  BaseSizes,
  BaseVarients,
  ExtendedVarients,
  Flow,
  GhostVarient,
  ImageSizes,
  Justify,
  OverlayVarient,
  Sizes,
  SpacingValue,
  TextDecorations,
  TextSizes,
  ThumbnailSize,
} from "@/core/types"

interface ThemeProps<
  TSizes extends BaseSizes | Sizes | TextSizes | ImageSizes | ThumbnailSize =
    BaseSizes,
  TVarient extends
    | BaseVarients
    | ExtendedVarients
    | OverlayVarient
    | GhostVarient = BaseVarients,
> {
  size: TSizes
  varient: TVarient
  align: Align
  justify: Justify
  flow: Flow
  spacing: SpacingValue
  decorations: TextDecorations
}

interface ButtonProps {
  size: BaseSizes
  varient: BaseVarients | ExtendedVarients | GhostVarient
}

export type { ThemeProps }
