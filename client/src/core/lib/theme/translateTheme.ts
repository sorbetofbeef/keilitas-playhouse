import type { Durations, PositionOpts, Positions, Steps } from "@/core/types"
import type { ThemeConfig } from "./theme"

export default function translateTheme(config: ThemeConfig) {
  const classList = []
  let styles: {
    [k: string]: string | Positions | number | undefined
    borderRadius?: string
    position?: Positions
    top?: number
    bottom?: number
    left?: number
    right?: number
  } = {}
  let transitions: { [k: string]: { [k: string]: number } } = {}
  let animations: { [k: string]: { [k: string]: [Steps, Durations] } } = {}
  for (const [k, v] of Object.entries(config)) {
    if (k && v) {
      switch (k) {
        case "shape": {
          const o = v as { borderRadius: string }
          styles = {
            ...styles,
            ...o,
          }
          break
        }
        case "position": {
          const o = v as Record<Positions, PositionOpts>
          const key = Object.keys(o)[0] as Positions
          styles = {
            ...styles,
            position: key,
            ...o[key],
          }
          break
        }
        case "transition": {
          const o = v as Record<string, Record<string, number>>
          transitions = {
            ...transitions,
            ...o,
          }
          break
        }
        case "animate": {
          const o = v as { [k: string]: { [k: string]: [Steps, Durations] } }
          animations = {
            ...animations,
            ...o,
          }
          break
        }
        case "borders": {
          const o = v as { colorScheme: string; border: string }
          classList.push(o.colorScheme, o.border)
          break
        }
        case "shadows": {
          const o = v as { colorScheme: string; elevation: string }
          classList.push(o.colorScheme, o.elevation)
          break
        }
        default:
          classList.push(v)
          break
      }
    }
  }
  console.log("From translateTheme: ")
  console.log("Class List: ", ...classList)
  console.log("Transitions: ", transitions)
  console.log("Animations: ", animations)
  console.log("Styles: ", styles)

  return {
    cn: classList.join(" "),
    sx: { ...styles },
    tx: { ...transitions },
    ax: { ...animations },
  }
}
