import { useTheme } from '../contexts/ThemeContext'
import './DarkModeToggle.css'

export const DarkModeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme()

  const handleThemeChange = () => {
    if (theme === 'system') {
      // If system, switch to opposite of current resolved theme
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
    } else if (theme === 'dark') {
      setTheme('light')
    } else {
      setTheme('dark')
    }
  }

  const getButtonText = () => {
    if (theme === 'system') {
      return `${resolvedTheme === 'dark' ? '🌙' : '☀️'} Auto`
    }
    return resolvedTheme === 'dark' ? '🌙 Dark' : '☀️ Light'
  }

  const getButtonTitle = () => {
    if (theme === 'system') {
      return `Currently following system preference (${resolvedTheme}). Click to switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode.`
    }
    return `Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`
  }

  return (
    <button
      className="theme-toggle"
      onClick={handleThemeChange}
      title={getButtonTitle()}
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {getButtonText()}
    </button>
  )
}