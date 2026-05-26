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
import { setProps } from "@/core/lib/theme/theme"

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
  onClick,
  size,
  varient,
  isLayout,
  formID,
  type,
  isDisabled,
  children,
  animate,
  whileHover,
  ...rest
}: Partial<ButtonProps>) => {
  const { sx, cx } = setProps({
    bg: varient ?? "primary",
    fg: varient ?? "primary",
    border: "ring",
    shadow: varient ?? "primary",
    shape: "rounded",
    className: rest.className,
    styles: rest.sx,
  })

  const whileTapShadowStyle = {
    boxShadow: sx.boxShadow ? sx.boxShadow : "",
  }

  return (
    <motion.button
      layout={isLayout}
      onClick={type === "button" ? onClick : undefined}
      onReset={type === "reset" ? onClick : undefined}
      onSubmit={type === "submit" ? onClick : undefined}
      form={formID}
      whileTap={
        animate ?
          {
            ...whileTapShadowStyle,
            scale: 1,
            transition: { type: "spring", damping: 50, stiffness: 1000 },
          }
        : undefined
      }
      whileHover={
        whileHover ?
          {
            scale: 1.1,
            transition: { type: "spring", damping: 50, stiffness: 1000 },
          }
        : undefined
      }
      transition={{ type: "spring", damping: 50, stiffness: 1000 }}
      style={{ borderRadius: sx.borderRadius }}
      className={`flex flex-row flex-nowrap items-center justify-around gap-x-2 flex-initial relative font-semibold w-fit bg-radial-[at_25%_25%] to-75% ${cx} ${buttonSize[size ?? "md"]}`}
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
  varient = "primary",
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
  varient = "primary",
  isLayout = false,
  type = "button",
  isDisabled = false,
  animate = true,
  whileHover = true,
  onClick,
  formID,
  ...rest
}: Partial<IconButtonProps>) => {
  const { cx } = setProps({ stroke: varient })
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
        className={cx}
      />
    </BaseButton>
  )
}

export const TextIconButton = ({
  icon = "close",
  size = "md",
  varient = "primary",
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
  const { cx } = setProps({ stroke: varient })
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
        className={cx}
      />
      {children}
    </BaseButton>
  )
}
