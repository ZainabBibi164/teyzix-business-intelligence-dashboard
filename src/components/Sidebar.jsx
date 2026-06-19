const navItems = [
  { label: 'Overview', icon: '📊' },
  { label: 'Revenue', icon: '💰' },
  { label: 'Customers', icon: '👥' },
  { label: 'Reports', icon: '📄' },
  { label: 'Settings', icon: '⚙️' }
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">TC</div>
        <div>
          <h1>TEYZIX CORE</h1>
          <p>Business Intelligence</p>
        </div>
      </div>

      <nav className="nav-list">
        {navItems.map((item) => (
          <button key={item.label} className="nav-item" type="button">
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>Live insights delivered for executive teams.</p>
      </div>
    </aside>
  )
}
