import type { PaperProps } from "./Paper.types.ts"

export const Paper = ({
  children,
  size = "fit",
  varient = "outline",
}: Partial<PaperProps>) => {
  const paperSize = {
    xl: "min-h-4xl sm:w-7xl",
    lg: "min-h-2xl sm:w-4xl",
    md: "min-h-xl sm:w-2xl",
    sm: "min-h-md sm:w-lg",
    xs: "min-h-xs sm:w-sm",
    fit: "h-40 sm:size-max",
    full: "h-40 sm:size-full",
  }[size]

  const colorScheme = {
    outline:
      "from-surface-from to-surface-to text-surface-text shadow-shadow/70 border-surface-text/70",
    primary:
      "from-primary-from to-primary text-surface-text shadow-shadow/70 border-primary/70",
    secondary:
      "from-secondary-from to-secondary text-surface-text shadow-shadow/70 border-secondary/70",
  }[varient]

  const shadows = {
    raised: "shadow-md",
    inset: "inset-shadow-sm inset-shadow-shadow/50",
    flat: "shadow-none shadow-none",
  }["raised"]

  return (
    <div
      className={`flex flex-col flex-1 sm:flex-initial justify-center items-center w-full p-2 sm:p-4 rounded-md bg-linear-100 ${paperSize} ${shadows} ${colorScheme} border-0`}
    >
      {children}
    </div>
  )
}
