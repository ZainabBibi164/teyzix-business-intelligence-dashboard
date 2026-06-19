import ThemeToggle from './ThemeToggle'

export default function HeaderBar({ title, subtitle, onRefresh, loading }) {
  return (
    <header className="header-bar">
      <div>
        <p className="eyebrow">Executive Dashboard</p>
        <h2>{title}</h2>
        <p className="subtitle">{subtitle}</p>
      </div>
      <div className="header-actions">
        <button type="button" className="refresh-button" onClick={onRefresh} disabled={loading}>
          {loading ? 'Refreshing…' : 'Refresh data'}
        </button>
        <ThemeToggle />
      </div>
    </header>
  )
}
