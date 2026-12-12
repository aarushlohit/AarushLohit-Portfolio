import { useTheme } from '../hooks/useTheme.js'
import { MoonIcon, SunIcon } from './icons.jsx'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-1.5 rounded-full hover:bg-white/25 transition-colors cursor-pointer text-white"
      aria-label={dark ? 'Switch to daylight beach' : 'Switch to starry night'}
      title={dark ? 'Daylight beach' : 'Starry night'}
    >
      {dark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
    </button>
  )
}
