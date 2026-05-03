import { createContext, use, useCallback, useMemo, useState } from 'react'
import {
  buttonSizeMap,
  headingSizeMap,
  subHeadingSizeMap,
  textSizeMap,
} from '../lib/theme/util'
import type { ReactNode } from 'react'
import type { CoreTheme } from '../lib/theme/types'

const defaultContext: CoreTheme = {
  container: {
    justify: ['center'],
    align: ['stretch'],
    flow: ['col'],
    gap: [2],
  },
  wrapper: {
    position: ['static', {}],
    animate: ['none', 'scale', 2, 0],
    transition: ['none'],
    z: ['100'],
  },
  surface: {
    colorScheme: ['primary'],
    shape: ['square'],
    shadows: ['primary', 2],
    borders: ['primary', 'border', 2],
    size: [
      {
        xl: 'w-full h-fit',
        lg: 'w-full h-fit',
        md: 'w-full h-fit',
        sm: 'w-full h-fit',
        xs: 'w-full h-fit',
      },
      'md',
    ],
    padding: [2],
  },
  header: {
    justify: ['center'],
    align: ['center'],
    flow: ['row'],
    gap: [0],
    textSize: [headingSizeMap, '2xl'],
    textColor: ['primary'],
    textDecorations: [['bl', 'ul']],
  },
  content: {
    justify: ['evenly'],
    align: ['stretch'],
    flow: ['col'],
    gap: [2],
    textSize: [textSizeMap, 'md'],
    textColor: ['primary'],
    textDecorations: [[]],
  },
  footer: {
    justify: ['evenly'],
    align: ['center'],
    flow: ['row'],
    gap: [2],
    textSize: [subHeadingSizeMap, 'lg'],
    textColor: ['secondary'],
    textDecorations: [['it']],
  },
  button: {
    animate: ['none', 'scale', 2, 0],
    colorScheme: ['primary'],
    shape: ['square'],
    shadows: ['primary', 2],
    borders: ['primary', 'outline', 1],
    textSize: [buttonSizeMap, 'md'],
    textColor: ['primary'],
    textDecorations: [[]],
  },
  image: {
    shape: ['square'],
    borders: ['transparent', 'none', 2],
    shadows: ['outline', 'flat'],
    align: ['center'],
  },
  input: {
    textSize: [textSizeMap, 'md'],
    textColor: ['primary'],
    shape: ['square'],
    shadows: ['primary', 'inset'],
    borders: ['outline', 'outline', 2],
    padding: [2],
    gap: [2],
  },
  label: {
    textSize: [textSizeMap, 'md'],
    textColor: ['primary'],
    textDecorations: [[]],
    transition: ['none'],
  },
}

export const ThemeContext = createContext({
  themeOpts: defaultContext,
  darkMode: false,
  darkModeOn: () => {},
  darkModeOff: () => {},
})

export const useTheme = () => {
  const context = use(ThemeContext)
  if (!context) {
    throw new Error('useCardContext must be used inside CardProvider')
  }
  return context
}

interface ContextOptions {
  children: ReactNode
  isDarkMode: boolean
}

export function ThemeProvider(props: ContextOptions) {
  const { isDarkMode, children } = props
  const [darkMode, setDarkMode] = useState(isDarkMode)

  const darkModeOn = useCallback(() => {
    setDarkMode(true)
  }, [])

  const darkModeOff = useCallback(() => {
    setDarkMode(false)
  }, [])

  const values = useMemo(
    () => ({
      themeOpts: defaultContext,
      darkMode,
      darkModeOn,
      darkModeOff,
    }),
    [darkMode, darkModeOff, darkModeOn],
  )

  return <ThemeContext value={values}>{children}</ThemeContext>
}
