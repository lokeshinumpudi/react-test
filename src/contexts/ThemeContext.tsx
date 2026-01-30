import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Theme = 'light' | 'dark' | 'system'

export interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: 'light' | 'dark'
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Get theme from localStorage, default to 'system'
    const savedTheme = localStorage.getItem('theme') as Theme | null
    return savedTheme || 'system'
  })

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    const root = document.documentElement
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')

    const updateResolvedTheme = () => {
      let resolved: 'light' | 'dark'
      
      if (theme === 'system') {
        resolved = mediaQuery.matches ? 'light' : 'dark'
      } else {
        resolved = theme
      }

      setResolvedTheme(resolved)
      
      // Apply theme to document
      root.setAttribute('data-theme', resolved)
      
      // Update theme-color meta tag if it exists
      const themeColorMeta = document.querySelector('meta[name="theme-color"]')
      if (themeColorMeta) {
        themeColorMeta.setAttribute('content', resolved === 'dark' ? '#242424' : '#ffffff')
      }
    }

    // Initial theme application
    updateResolvedTheme()

    // Listen for system theme changes
    mediaQuery.addEventListener('change', updateResolvedTheme)

    // Save theme to localStorage
    localStorage.setItem('theme', theme)

    return () => {
      mediaQuery.removeEventListener('change', updateResolvedTheme)
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}