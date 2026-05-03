import type { HeadingProps } from "./Heading.types"

export const Heading = ({
  tag = "h1",
  align = "center",
  size = "lg",
  varient = "primary",
  decoration = ["ul"],
  children,
  className,
}: Partial<HeadingProps>) => {
  const headingSize = {
    "3xl": "text-5xl sm:text-7xl md:text-9xl font-black",
    "2xl": "text-4xl sm:text-5xl md:text-7xl font-black",
    xl: "text-4xl sm:text-5xl md:text-6xl font-black",
    lg: "text-3xl sm:text-3xl md:text-5xl font-extrabold",
    md: "text-3xl sm:text-3xl md:text-4xl font-bold",
    sm: "text-2xl sm:text-2xl md:text-3xl font-bold",
    xs: "text-xl sm:text-2xl md:text-2xl font-bold",
    "2xs": "text-xl sm:text-xl md:text-xl font-bold",
  }[size]

  const type = {
    h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h1 {...props} />,
    h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 {...props} />,
    h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...props} />,
    h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h4 {...props} />,
  }

  const alignment = {
    start: "text-start",
    center: "mx-auto text-center",
    end: "text-end",
    stretch: "text-center",
  }[align]

  const colorScheme = {
    transparent: "text-fg decoration-primary",
    outline: "text-fg decoration-neutral-dark",
    primary: "text-fg decoration-primary",
    secondary: "text-fg decoration-secondary",
    error: "text-error-fg decoration-error",
    success: "text-success-fg decoration-success",
    overlay: "text-fg-light decoration-neutral",
  }[varient]

  const textDecoration = {
    it: "italic",
    ul: "underline",
    ol: "overline",
    st: "strikethrough",
    bl: "",
    eb: "",
    bd: "",
    sb: "",
  }

  const dClass = []

  for (const decor of decoration) {
    dClass.push(textDecoration[decor])
  }

  const decorationClasses = dClass.length > 1 ? dClass.join(" ") : dClass[0]

  const BaseHeader = type[tag]
  return (
    <BaseHeader
      className={`max-w-full px-4 py-2 ${decorationClasses} ${colorScheme} ${headingSize} ${alignment} ${className ?? ""}`}
    >
      {children}
    </BaseHeader>
  )
}
