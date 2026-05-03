import type {
  Activations,
  Align,
  Animations,
  BorderSizes,
  Borders,
  Durations,
  Elevations,
  Flow,
  Justify,
  PositionOpts,
  Positions,
  Shapes,
  Sizes,
  Spacing,
  Steps,
  TextDecorations,
  TextSizes,
  Transitions,
  ZIndex,
} from "@/core/types"
import {
  setAlignment,
  setAnimation,
  setBorders,
  setColorScheme,
  setFlow,
  setGap,
  setJustification,
  setPadding,
  setPosition,
  setShadows,
  setShape,
  setSize,
  setTextColor,
  setTextDecorations,
  setTextSize,
  setTransition,
  setZIndex,
  type ThemeConfig,
  type ThemeOpts,
} from "./theme"
import type { TargetConfig, Varients } from "./types"

export const configMap: TargetConfig = {
  align: setAlignment,
  borders: setBorders,
  colorScheme: setColorScheme,
  flow: setFlow,
  justify: setJustification,
  position: setPosition,
  shadows: setShadows,
  shape: setShape,
  gap: setGap,
  padding: setPadding,
  size: setSize,
  animate: setAnimation,
  transition: setTransition,
  textSize: setTextSize,
  textDecorations: setTextDecorations,
  textColor: setTextColor,
  z: setZIndex,
} as const

export default function setTheme(
  theme: ThemeOpts,
  prev?: ThemeConfig,
): Partial<ThemeConfig> {
  let config = prev ? { ...prev } : ({} as ThemeConfig)
  for (const [k, v] of Object.entries(theme)) {
    if (k in configMap) {
      if (v) {
        if (configMap[k]) {
          switch (k) {
            case "colorScheme": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Varients),
              }
              break
            }
            case "transition": {
              if (v[0] === "none") {
                break
              }
              config = {
                ...config,
                [k]: configMap[k](v[0] as Transitions),
              }
              break
            }
            case "shape": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Shapes),
              }
              break
            }
            case "gap": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Spacing),
              }
              break
            }
            case "padding": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Spacing),
              }
              break
            }
            case "animate": {
              if (v[0] === "none") {
                break
              }
              config = {
                ...config,
                [k]: configMap[k](
                  v[0] as Activations,
                  v[1] as Animations,
                  v[2] as Steps,
                  v[3] as Durations,
                ),
              }
              break
            }
            case "position": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Positions, v[1] as PositionOpts),
              }
              break
            }
            case "justify": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Justify),
              }
              break
            }
            case "align": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Align),
              }
              break
            }
            case "shadows": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Varients, v[1] as Elevations),
              }
              break
            }
            case "borders": {
              config = {
                ...config,
                [k]: configMap[k](
                  v[0] as Varients,
                  v[1] as Borders,
                  v[2] as BorderSizes,
                ),
              }
              break
            }
            case "flow": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Flow),
              }
              break
            }
            case "size": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Record<Sizes, string>, v[1] as Sizes),
              }
              break
            }
            case "textColor": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Varients),
              }
              break
            }
            case "textDecorations": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as Array<TextDecorations>),
              }
              break
            }
            case "textSize": {
              config = {
                ...config,
                [k]: configMap[k](
                  v[0] as Record<TextSizes, string>,
                  v[2] as TextSizes,
                ),
              }
              break
            }
            case "z": {
              config = {
                ...config,
                [k]: configMap[k](v[0] as ZIndex),
              }
              break
            }
          }
        }
      }
    }
  }

  return {
    ...config,
  }
}
