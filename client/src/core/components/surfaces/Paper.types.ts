import type { BaseComponentProps, Sizes } from "../../types"

interface PaperProps extends Omit<BaseComponentProps, "size"> {
  size: Sizes | "fit"
}

export type { PaperProps }
