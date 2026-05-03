import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Delete,
  Edit,
  Mail,
  Menu,
  Search,
  Upload,
  UserRoundPlus,
  UserRoundX,
  X,
} from "lucide-react"
import { motion } from "motion/react"
import type {
  ButtonProps,
  IconButtonProps,
  TextButtonProps,
  TextIconButtonProps,
} from "./Button.types"

const text = {
  transparent: "text-surface-text",
  outline: "text-surface-text",
  primary: "text-surface-text",
  secondary: "text-surface-text",
  success: "text-success-dark",
  error: "text-error-dark",
}

const border = {
  transparent: "ring-0",
  outline: "ring-1 ring-neutral-dark",
  primary: "ring-1 ring-primary",
  secondary: "ring-1 ring-secondary",
  success: "ring-1 ring-success",
  error: "ring-1 ring-error",
}

const background = {
  transparent: "bg-transparent text-surface-text",
  outline: "from-surface to-surface-to",
  primary: "from-surface to-on-primary",
  secondary: "from-surface to-on-secondary",
  success: "from-surface to-on-success",
  error: "from-surface to-on-error",
}

const buttonShadow = {
  inset: {
    sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0)" },
    cx: "inset-shadow-sm inset-shadow-shadow/50",
  },
  outline: {
    sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
    cx: "shadow-md shadow-shadow/50",
  },
  primary: {
    sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
    cx: "shadow-md shadow-shadow/50",
  },
  secondary: {
    sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
    cx: "shadow-md shadow-shadow/50",
  },
  success: {
    sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
    cx: "shadow-md shadow-shadow/50",
  },
  error: {
    sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
    cx: "shadow-md shadow-shadow/50",
  },
  transparent: {
    sx: { boxShadow: "" },
    cx: "shadow-none",
  },
}

const buttonSize = {
  "3xl": "text-3xl py-3 px-7",
  "2xl": "text-2xl py-3 px-6",
  xl: "text-xl py-2 px-5",
  lg: "text-lg py-2 px-4",
  md: "text-base py-1 px-3",
  sm: "text-sm py-1 px-2",
  xs: "text-xs py-0.5 px-1",
  "2xs": "text-2xs py-0.5 px-0.5",
}

const strokeColors = {
  transparent: "stroke-surface-text",
  outline: "stroke-surface-text",
  primary: "stroke-surface-text",
  secondary: "stroke-surface-text",
  success: "stroke-success-dark",
  error: "stroke-success-dark",
}

const iconSizes = {
  "3xl": 36,
  "2xl": 32,
  xl: 28,
  lg: 24,
  md: 20,
  sm: 16,
  xs: 12,
  "2xs": 8,
}

const icons = {
  delete: Delete,
  edit: Edit,
  search: Search,
  close: X,
  ok: Check,
  mail: Mail,
  blockUser: UserRoundX,
  addUser: UserRoundPlus,
  next: ChevronRight,
  prev: ChevronLeft,
  up: ChevronUp,
  down: ChevronDown,
  menu: Menu,
  upload: Upload,
}

const BaseButton = ({
  size,
  varient,
  onClick,
  isLayout,
  formID,
  type,
  isDisabled,
  children,
  animate,
  whileHover,
  ...rest
}: Partial<ButtonProps>) => {
  const visualClasses = `${background[varient ?? "primary"]} ${border[varient ?? "primary"]} ${text[varient ?? "primary"]}`
  const whileTapShadowStyle =
    varient === "transparent"
      ? {
          ...buttonShadow.transparent.sx,
        }
      : {
          ...buttonShadow.inset.sx,
        }

  return (
    <motion.button
      layout={isLayout}
      onClick={type === "button" ? onClick : undefined}
      onReset={type === "reset" ? onClick : undefined}
      onSubmit={type === "submit" ? onClick : undefined}
      form={formID}
      whileTap={
        animate
          ? {
              ...whileTapShadowStyle,
              scale: 1,
              transition: { type: "spring", damping: 50, stiffness: 1000 },
            }
          : undefined
      }
      whileHover={
        whileHover
          ? {
              scale: 1.1,
              transition: { type: "spring", damping: 50, stiffness: 1000 },
            }
          : undefined
      }
      transition={{ type: "spring", damping: 50, stiffness: 1000 }}
      style={{
        borderRadius: "0.5rem",
        border: "0px",
      }}
      className={`flex flex-row flex-nowrap items-center justify-around gap-x-2 flex-initial relative  font-semibold w-fit bg-radial-[at_25%_25%] to-75% ${visualClasses} ${buttonSize[size ?? "md"]} ${buttonShadow[varient ?? "outline"].cx}`}
      type={type}
      disabled={isDisabled}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

export const TextButton = ({
  size = "md",
  varient = "outline",
  isLayout = false,
  type = "button",
  isDisabled = false,
  animate = true,
  whileHover = true,
  onClick,
  formID,
  children,
  ...rest
}: Partial<TextButtonProps>) => {
  const props = {
    size,
    varient,
    isLayout,
    type,
    isDisabled,
    onClick,
    formID,
    animate,
    whileHover,
    children,
  }
  return (
    <BaseButton
      {...props}
      {...rest}
    />
  )
}

export const IconButton = ({
  icon = "close",
  size = "md",
  varient = "outline",
  isLayout = false,
  type = "button",
  isDisabled = false,
  animate = true,
  whileHover = true,
  onClick,
  formID,
  ...rest
}: Partial<IconButtonProps>) => {
  const strokeColor = strokeColors[varient]
  const iconSize = iconSizes[size]
  const Icon = icons[icon]
  const props = {
    icon,
    size,
    varient,
    isLayout,
    type,
    isDisabled,
    onClick,
    formID,
    animate,
    whileHover,
  }

  return (
    <BaseButton
      {...props}
      {...rest}
    >
      <Icon
        size={iconSize}
        className={strokeColor}
      />
    </BaseButton>
  )
}

export const TextIconButton = ({
  icon = "close",
  size = "md",
  varient = "outline",
  isLayout = false,
  type = "button",
  isDisabled = false,
  animate = true,
  whileHover = true,
  onClick,
  formID,
  children,
  ...rest
}: Partial<TextIconButtonProps>) => {
  const Icon = icons[icon]
  const iconSize = iconSizes[size]
  const strokeColor = strokeColors[varient]
  const props = {
    icon,
    size,
    varient,
    isLayout,
    type,
    isDisabled,
    onClick,
    formID,
    animate,
    whileHover,
  }

  return (
    <BaseButton
      {...props}
      {...rest}
    >
      <Icon
        size={iconSize}
        className={strokeColor}
      />
      {children}
    </BaseButton>
  )
}
