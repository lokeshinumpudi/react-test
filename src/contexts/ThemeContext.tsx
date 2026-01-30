import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  effectiveTheme: 'light' | 'dark'
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Get stored theme preference, default to 'system'
    const stored = localStorage.getItem('theme') as Theme
    return stored && ['light', 'dark', 'system'].includes(stored) ? stored : 'system'
  })

  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>(() => {
    if (theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    }
    return theme
  })

  useEffect(() => {
    // Store theme preference
    localStorage.setItem('theme', theme)

    // Update effective theme based on selection
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
      const updateTheme = (e: MediaQueryListEvent) => {
        setEffectiveTheme(e.matches ? 'light' : 'dark')
      }

      setEffectiveTheme(mediaQuery.matches ? 'light' : 'dark')
      mediaQuery.addEventListener('change', updateTheme)

      return () => mediaQuery.removeEventListener('change', updateTheme)
    } else {
      setEffectiveTheme(theme)
    }
  }, [theme])

  useEffect(() => {
    // Apply theme to document root
    const root = document.documentElement
    root.classList.remove('light-theme', 'dark-theme')
    root.classList.add(`${effectiveTheme}-theme`)
  }, [effectiveTheme])

  const value: ThemeContextType = {
    theme,
    setTheme,
    effectiveTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}