import useDashboardStore from '../store/useDashboardStore'

export default function ThemeToggle() {
  const { theme, setTheme } = useDashboardStore()
  const active = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(active ? 'light' : 'dark')}
      aria-label="Toggle theme"
    >
      <span>{active ? '🌙' : '☀️'}</span>
      <span>{active ? 'Dark' : 'Light'}</span>
    </button>
  )
}
