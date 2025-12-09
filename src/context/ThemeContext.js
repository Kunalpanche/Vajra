"use client"

import { createContext, useState, useContext } from "react"
import { darkTheme, lightTheme } from "../theme/colors"

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)

  const theme = isDark ? darkTheme : lightTheme

  const toggleTheme = () => setIsDark(!isDark)

  return <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
