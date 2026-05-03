import type { ThemeOpts } from "../theme"

type ThemeKeys =
  | "sections_container"
  | "sections_content"
  | "sections_footer"
  | "sections_header"
  | "sections_surface"
  | "sections_wrapper"
  | "components_card"
  | "components_form"
  | `custom_${string}`

type CustomTheme = `custom_${string}`

async function addCustomTheme<K extends keyof ThemeOpts>(
  key: CustomTheme,
  customTheme: Theme<K>,
  mergeKey?: ThemeKeys,
) {
  try {
    let theme = {} as Record<string, Pick<ThemeOpts, K>>
    if (mergeKey) {
      const prev = await getThemeFromStore(key)
      theme = {
        ...theme,
        ...prev,
      }
    }

    theme = {
      ...theme,
      ...customTheme,
    }
    saveCustomTheme(key, theme)
  } catch (err) {
    console.log(err)
  }
}

type Theme<K extends keyof ThemeOpts> = Record<string, Pick<ThemeOpts, K>>

function saveCustomTheme<K extends keyof ThemeOpts>(
  key: CustomTheme,
  theme: Theme<K>,
) {
  try {
    const data = JSON.stringify(theme)
    if (data) {
      localStorage.setItem(key, data)
    } else {
      throw new Error("Error encoding data to json")
    }
  } catch (err) {
    console.error(err)
  }
}

async function getThemeFromStore<K extends keyof ThemeOpts>(
  key: ThemeKeys,
): Promise<Theme<K>> {
  const parts = key.split("_")
  let theme = {} as Theme<K>
  if (parts[0] !== "custom") {
    const data = await import(`/data/themes/${parts[0]}/${parts[1]}.json`, {
      with: { type: "json" },
    })
    const themeStr = JSON.parse(data)
    if (themeStr) {
      theme = JSON.parse(themeStr)
    } else {
      throw new Error("Theme not in store")
    }
  } else if (parts[0] === "custom") {
    const themeStr = localStorage.getItem(key)
    if (themeStr) {
      theme = JSON.parse(themeStr)
    }
  } else {
    throw new Error("malformed theme key")
  }

  return theme
}
