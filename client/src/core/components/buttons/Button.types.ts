import type { ReactNode } from "react"

import type { BaseButtonProps, Icons } from "../../types"

// BaseComponentProps
//  type: ButtonType
//  color: ExtendedColors | Colors
//  isLayout: boolean
//  isDisabled: boolean
//  formID: string
//  onClick?: MouseEventHandler<HTMLButtonElement>
//  sx: CSSProperties
//  children: ReactNode
//  className: string
//  color: Colors
//  size: Sizes
//  shadow: Shadows
//  spacing: Spacing
//  outline: boolean

interface ButtonProps extends BaseButtonProps {
  children: ReactNode
}

interface IconButtonProps extends BaseButtonProps {
  icon: Icons
}

interface TextButtonProps extends BaseButtonProps {
  children: ReactNode
}

interface TextIconButtonProps extends BaseButtonProps {
  children: ReactNode
  icon: Icons
}

export type {
  ButtonProps,
  IconButtonProps,
  TextButtonProps,
  TextIconButtonProps,
}
