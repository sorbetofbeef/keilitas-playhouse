import type { Component } from "react"
import type { BaseContainerProps } from "../../types"
import { Heading } from "./Heading"
import type { HeadingProps } from "./Heading.types"
import { SubHeading } from "./SubHeading"
import { Text } from "./Text"
import type { TextProps } from "./Text.types"

export enum TextTypes {
  TextType = "text",
  SubHeadingType = "subHeading",
  HeadingType = "heading",
}

interface TextGroupProps extends BaseContainerProps {
  configs: Array<
    [string, TextTypes, Partial<TextProps> | Partial<HeadingProps>]
  >
}

export const TextGroup = (props: Partial<TextGroupProps>) => {
  const { configs } = props
  let components: Array<{ key: string; Component: React.JSX.Element }> = []
  if (configs) {
    for (const [k, t, v] of configs) {
      switch (t) {
        case "heading":
          components = [
            ...components,
            {
              key: k,
              Component: (
                <Heading
                  key={k}
                  {...v}
                />
              ),
            },
          ]
          break
        case "subHeading":
          components = [
            ...components,
            {
              key: k,
              Component: (
                <SubHeading
                  key={k}
                  {...v}
                />
              ),
            },
          ]
          break
        case "text":
          components = [
            ...components,
            {
              key: k,
              Component: (
                <Text
                  key={k}
                  {...v}
                />
              ),
            },
          ]
          break
        default:
          break
      }
    }

    return (
      <div className='grid grid-cols-2 justify-between gap-x-10 gap-y-2'>
        {components.map((tex) => (
          <div
            key={tex.key}
            className='col-span-1'
          >
            {tex.Component}
          </div>
        ))}
      </div>
    )
  } else {
    return <div>Configs are required</div>
  }
}
