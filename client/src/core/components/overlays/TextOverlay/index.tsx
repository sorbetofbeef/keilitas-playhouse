import { Text } from "../../typography/Text"
import { ElementWrapper } from "./ElementWrapper"
import { TextBackdrop } from "./TextBackdrop"
import type { TextProps } from "../../typography/Text.types"
import type { ReactNode } from "react"

export function TextOverlay({
  children,
  text,
  config,
}: {
  children: ReactNode
  text: string
  config: Omit<Partial<TextProps>, "children">
}) {
  return (
    <ElementWrapper>
      <TextBackdrop>
        <Text {...config}>{text}</Text>
      </TextBackdrop>
      {children}
    </ElementWrapper>
  )
}
