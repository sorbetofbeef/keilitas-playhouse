import type { BaseTypographyProps } from "../../types"

type HeadingTags = "h1" | "h2" | "h3" | "h4"

interface HeadingProps extends BaseTypographyProps {
  tag: HeadingTags
}

export type { HeadingProps }
