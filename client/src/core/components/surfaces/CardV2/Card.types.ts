import type { CardTheme } from "@/core/lib/theme/models/themes"
import type { BaseComponentProps } from "../../../types"

interface CardProps extends BaseComponentProps {
  theme: Partial<CardTheme>
}

export type { CardProps }
