import { useTheme } from '../contexts/ThemeContext'
import './ThemeToggle.css'

export function ThemeToggle() {
  const { theme, setTheme, effectiveTheme } = useTheme()

  const handleToggle = () => {
    // Cycle through: system -> light -> dark -> system
    if (theme === 'system') {
      setTheme('light')
    } else if (theme === 'light') {
      setTheme('dark')
    } else {
      setTheme('system')
    }
  }

  const getLabel = () => {
    if (theme === 'system') {
      return `Auto (${effectiveTheme === 'light' ? 'Light' : 'Dark'})`
    }
    return theme === 'light' ? 'Light' : 'Dark'
  }

  const getIcon = () => {
    if (theme === 'system') {
      return '🌗' // Auto/system preference
    }
    return effectiveTheme === 'light' ? '☀️' : '🌙'
  }

  return (
    <button
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={`Switch theme. Current: ${getLabel()}`}
      title={`Switch theme. Current: ${getLabel()}`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {getIcon()}
      </span>
      <span className="theme-toggle-label">{getLabel()}</span>
    </button>
  )
}