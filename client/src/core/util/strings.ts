export const fileFromPath = (filepath: string) => {
  const parts = filepath.split('/')
  const filename = parts[parts.length - 1]
  return filename
}

export function createTitleText(input: string) {
  const parts = input.split('_')
  let formattedParts = []
  let formattedText: string
  if (parts.length > 1) {
    formattedParts = parts.map((p) => {
      const first = p.charAt(0).toUpperCase()
      const rest = p.slice(1).toLowerCase()
      const fWord = `${first}${rest}`
      return fWord
    })
    formattedText = formattedParts.join(' ')
  } else {
    const p = parts[0]
    const first = p.charAt(0).toUpperCase()
    const rest = p.slice(1).toLowerCase()
    formattedText = `${first}${rest}`
  }
  return formattedText
}

export function makeSnakeCase(input: string) {
  const parts = input.split(' ')
  let formattedParts = []
  let formattedText: string
  if (parts.length > 1) {
    formattedParts = parts.map((p) => {
      const word = p.toLowerCase()
      return word
    })
    formattedText = formattedParts.join('_')
  } else {
    const p = parts[0]
    formattedText = p.toLowerCase()
  }
  return formattedText
}
