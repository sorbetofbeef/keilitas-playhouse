import type { ThemeOpts } from "../theme"

interface CardTheme {
  [k: string]:
    | Pick<ThemeOpts, keyof ThemeOpts>
    | Record<string, Partial<ThemeOpts>>
    | undefined
  wrapper: Pick<ThemeOpts, "position" | "transition" | "animate">
  container: Pick<ThemeOpts, "justify" | "flow" | "align" | "gap">
  surface: Pick<
    ThemeOpts,
    "colorScheme" | "padding" | "size" | "shadows" | "borders" | "shape"
  >
  header: Pick<ThemeOpts, "text" | "padding" | "align" | "flow" | "justify">
  content: Pick<
    ThemeOpts,
    "flow" | "align" | "padding" | "justify" | "text" | "image"
  >
  footer: Pick<ThemeOpts, "flow" | "align" | "padding" | "justify" | "text">
}

interface FormTheme {
  [k: string]:
    | Pick<ThemeOpts, keyof ThemeOpts>
    | Record<string, Pick<ThemeOpts, keyof ThemeOpts>>
    | undefined
  wrapper: Pick<ThemeOpts, "position" | "transition" | "animate">
  container: Pick<ThemeOpts, "justify" | "flow" | "align" | "gap">
  surface: Pick<
    ThemeOpts,
    "colorScheme" | "padding" | "size" | "shadows" | "borders" | "shape"
  >
  header: Pick<ThemeOpts, "text" | "padding" | "align" | "flow" | "justify">
  inputs: Pick<ThemeOpts, "flow" | "align" | "padding" | "justify" | "text">
  customTheme?: Record<string, Partial<ThemeOpts>>
}

interface FormActionsTheme {
  [k: string]:
    | Pick<ThemeOpts, keyof ThemeOpts>
    | Record<string, Pick<ThemeOpts, keyof ThemeOpts>>
    | undefined
  group?: Pick<ThemeOpts, "flow" | "align" | "padding" | "justify">
  submitButton?: Pick<
    ThemeOpts,
    "colorScheme" | "size" | "padding" | "shadows" | "borders"
  >
  resetButton?: Pick<
    ThemeOpts,
    "colorScheme" | "size" | "padding" | "shadows" | "borders"
  >
  customTheme?: Record<string, Pick<ThemeOpts, keyof ThemeOpts>>
}

export type { CardTheme, FormActionsTheme, FormTheme }
