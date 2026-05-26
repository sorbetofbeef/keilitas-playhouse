import { Link } from "@tanstack/react-router"
import { motion } from "motion/react"
import { StaticImage } from "../images/Image"
import { Heading } from "../typography/Heading"
import { SubHeading } from "../typography/SubHeading"
import type { ReactNode } from "react"
import type { Sizes, TextSizes } from "../../types"
import type { BaseImageProps } from "../images/Image.types"
import type {
  BaseCardProps,
  CardProps,
  HoverTransition,
  HoverableCardProps,
} from "./Card.types"

interface ClickableProps {
  children: (transition: HoverTransition) => ReactNode
  to: string
}

const Clickable = ({ children, to }: ClickableProps) => {
  const transition: HoverTransition = {
    whileHover: {
      y: -5,
      borderColor: "var(--border-primary-primary)",
    },
  }
  return <Link to={to}>{children(transition)}</Link>
}

const Card = ({ children, transition, ...rest }: HoverableCardProps) => {
  const { size, varient } = rest
  const options = {
    cardSize: {
      xl: "min-h-128 max-h-184 xl:max-h-152 xl:basis-2xl sm:min-w-md",
      lg: "min-h-144 max-h-152 xl:max-h-144 xl:basis-2xl sm:basis-md",
      md: "min-h-120 max-h-136 lg:max-h-120 lg:basis-xl sm:basis-md",
      sm: "min-h-112 max-h-112 md:basis-sm",
      xs: "min-h-56 max-h-72 sm:basis-xs",
      success: "from-success-from to-success-to",
      error: "from-error-from to-error-to",
    }[size],
    colorScheme: {
      brand:
        "from-from-brand to-to-brand text-fg-brand shadow-shadow-brand/50 border-border-primary/50",
      primary:
        "from-from-primary to-to-primary text-fg shadow-shadow-primary/50 border-border-brand/50",
      secondary:
        "from-from-secondary to-to-secondary text-fg-alt shadow-shadow-secondary/50 border-border-secondary/50",
      success:
        "from-from-success to-to-success text-fg-success shadow-shadow-success/50 border-border-success/50",
      error:
        "from-from-error to-to-error text-fg-error shadow-shadow-error/50 border-border-error/50",
    }[varient],
    shadowVariant: {
      raised: "shadow-lg",
      inset: "inset-shadow-sm inset-shadow-shadow/50",
      flat: "shadow-none shadow-none",
    }["raised"],
    textSize: {
      xl: "text-2xl font-semibold",
      lg: "text-2xl font-semibold",
      md: "text-xl font-semibold",
      sm: "text-lg font-semibold",
      xs: "text-base font-semibold",
    }[size],
    cardFlow: {
      xl: "xl:flex-row xl:justify-between xl:items-stretch",
      lg: "xl:flex-row xl:justify-between xl:items-stretch",
      md: "lg:flex-row lg:justify-between lg:items-stretch",
      sm: "sm:justify-between sm:items-stretch",
      xs: "sm:justify-between sm:items-stretch",
    }[size],
  }
  return (
    <motion.div
      layout
      whileHover={{
        ...transition?.whileHover,
      }}
      hidden={rest.hidden}
      className={`overflow-hidden flex flex-col justify-start items-center rounded-lg bg-linear-to-r from-80% ${options.colorScheme} ${options.cardFlow} ${options.shadowVariant} ${options.cardSize} border-2 ${options.textSize} ${rest.className}`}
    >
      {children}
    </motion.div>
  )
}

const BaseCard = ({ children, isLink, to, ...rest }: BaseCardProps) => {
  if (isLink) {
    return (
      <Clickable to={to ?? ""}>
        {(transition) => (
          <Card
            transition={transition}
            {...rest}
          >
            {children}
          </Card>
        )}
      </Clickable>
    )
  } else {
    return <Card {...rest}>{children}</Card>
  }
}

interface CardTextProps {
  children: ReactNode
  size: Sizes
}

const CardTextGroup = ({ children, size }: CardTextProps) => {
  const baseDX = "flex-initial"
  const dx = {
    xl: "basis-full xl:shrink xl:max-w-1/2",
    lg: "basis-full xl:shrink xl:basis-1/2",
    md: "basis-full lg:shrink lg:basis-1/2",
    sm: "basis-1/4 shrink",
    xs: "basis-1/4 shrink",
  }[size]

  const baseFlow = "flex flex-col"
  const flow = {
    xl: "justify-center items-stretch xl:justify-center xl:items-center",
    lg: "justify-center items-stretch xl:justify-center xl:items-center",
    md: "justify-center items-stretch lg:justify-center lg:items-center",
    sm: "justify-end items-center",
    xs: "justify-end items-center",
  }[size]

  return (
    <div className={`pb-2 ${baseDX} ${dx} ${baseFlow} ${flow}`}>{children}</div>
  )
}

const CardImage = ({
  align = "top",
  config,
  local,
}: Partial<BaseImageProps>) => {
  const baseFlow = "flex flex-1 justify-start items-stretch"
  return (
    <div className={`grow-2 overflow-hidden ${baseFlow}`}>
      <StaticImage
        // isThumb={isThumb}
        // size={size}
        local={local}
        config={config}
        align={align}
      />
    </div>
  )
}

export const ImageTitleCard = ({
  content = {},
  className = "",
  isLink = false,
  to = "",
  size = "md",
  varient = "primary",
  hidden = false,
  styles: sx = {},
}: Partial<CardProps>) => {
  const { title, subTitle, contentConfig } = content

  const titleSize = {
    xl: "lg",
    lg: "md",
    md: "sm",
    sm: "xs",
    xs: "2xs",
  }[size]

  return (
    <BaseCard
      className={className}
      isLink={isLink}
      styles={sx}
      to={to}
      size={size}
      varient={varient}
      hidden={hidden}
    >
      <CardImage config={contentConfig} />
      <CardTextGroup size={size}>
        <Heading
          tag='h4'
          varient={varient}
          size={titleSize as TextSizes}
          decorations={[]}
        >
          {title}
        </Heading>
        <SubHeading
          varient={varient}
          size={size}
          decorations={["it"]}
        >
          {subTitle}
        </SubHeading>
      </CardTextGroup>
    </BaseCard>
  )
}

export const ImageTitleInfoCard = ({
  children,
  content = {},
  local = false,
  className = "",
  isLink = false,
  to = undefined,
  size = "md",
  varient = "primary",
  hidden = false,
  styles: sx = {},
}: Partial<CardProps>) => {
  const { title, contentConfig } = content
  return (
    <BaseCard
      className={className}
      isLink={isLink}
      styles={sx}
      to={to}
      size={size}
      varient={varient}
      hidden={hidden}
    >
      <CardImage
        // size={size}
        config={contentConfig}
        local={local}
      />
      <CardTextGroup size={size}>
        <Heading
          tag='h4'
          size={size}
          varient={varient}
          decorations={[]}
        >
          {title}
        </Heading>
        {children}
      </CardTextGroup>
    </BaseCard>
  )
}
