import { ContentBar } from "../bars/ContentBar"
import { Heading } from "../typography/Heading"
import type { Align, Sizes, TextSizes } from "../../types"
import type { HeaderType, SectionHeader, SectionProps } from "./Section.types"

const defaultHeader = {
  text: "",
  align: "start",
  size: "md",
  type: "title",
} as SectionHeader

const titleSize = {
  xl: "2xl",
  lg: "2xl",
  md: "xl",
  sm: "xl",
  xs: "lg",
}

const TitleHeading = (props: SectionHeader) => {
  const { align, size, text } = props
  return (
    <Heading
      align={align}
      size={titleSize[size] as TextSizes}
    >
      {text}
    </Heading>
  )
}

const BannerHeading = (props: SectionHeader) => {
  const { size, text, align } = props

  return (
    <ContentBar
      title={text}
      justify='start'
      align={align}
      size={titleSize[size] as TextSizes}
    />
  )
}

const Head = (props: {
  text: string
  align: Align
  size: Sizes
  type?: HeaderType
}) => {
  if (props.type) {
    return {
      title: (
        <TitleHeading
          text={props.text}
          align={props.align}
          size={props.size}
        />
      ),
      banner: (
        <BannerHeading
          text={props.text}
          align={props.align}
          size={props.size}
        />
      ),
      bubble: (
        <TitleHeading
          text={props.text}
          align={props.align}
          size={props.size}
        />
      ),
    }[props.type]
  }
}

export const Section = ({
  children,
  className,
  size = "xl",
  header = defaultHeader,
  varient = "primary",
}: Partial<SectionProps>) => {
  const colorScheme = {
    primary:
      "from-from-primary to-to-primary text-fg shadow-shadow-primary/70 border-border-primary/70",
    secondary:
      "from-secondary-from to-to-secondary text-fg-alt shadow-shadow-secondary/70 border-border-secondary/70",
    brand:
      "from-from-brand to-to-brand text-fg-brand shadow-shadow-brand/70 border-border-brand/70",
  }[varient]

  const shadowVariant = {
    raised: "shadow-lg",
    inset: "inset-shadow-sm inset-shadow-shadow/50",
    flat: "shadow-none",
  }["raised"]

  const sectionSize = {
    xl: "sm:max-w-9xl",
    lg: "sm:max-w-8xl",
    md: "sm:max-w-7xl",
    sm: "sm:max-w-6xl",
    xs: "sm:max-w-5xl",
  }[size]

  const cx = `rounded-md bg-linear-90 from-80% border-2 p-2 sm:p-4 ${sectionSize} ${colorScheme} ${shadowVariant} ${className}`

  if (header.type === "title") {
    return (
      <section
        className={`relative flex flex-col w-full justify-evenly items-center flex-1 ${cx}`}
      >
        <Head {...header} />
        <div
          className={`w-full flex flex-col sm:flex-row sm:flex-wrap flex-1 sm:flex-initial justify-evenly content-center items-center gap-4`}
        >
          {children}
        </div>
      </section>
    )
  }
  if (header.type === "bubble") {
    return (
      <section
        className={`relative flex flex-col w-full justify-evenly items-center flex-1 ${cx}`}
      >
        <Head {...header} />
        <div
          className={`w-full flex flex-col sm:flex-row sm:flex-wrap flex-1 sm:flex-initial justify-evenly content-center items-center gap-4`}
        >
          {children}
        </div>
      </section>
    )
  }
  return (
    <section
      className={`relative flex flex-col w-full justify-evenly items-center flex-1`}
    >
      <Head {...header} />
      <div
        className={`w-full flex flex-col sm:flex-row sm:flex-wrap flex-1 sm:flex-initial justify-evenly content-center items-center gap-4 ${cx}`}
      >
        {children}
      </div>
    </section>
  )
}
