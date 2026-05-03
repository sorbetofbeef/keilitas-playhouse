import { createContext, useContext } from "react"

export const CaroselContext = createContext(null)

export const useCarosel = () => {
  const context = useContext(CaroselContext)

  if (context === null) {
    throw new Error("useCarosel must be used within CaroselProvider")
  }

  return context
}
