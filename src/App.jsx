import { useEffect } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'
import useDashboardStore from './store/useDashboardStore'
import Sidebar from './components/Sidebar'
import HeaderBar from './components/HeaderBar'
import KpiCard from './components/KpiCard'
import ChartCard from './components/ChartCard'
import DataTable from './components/DataTable'
import './App.css'

function App() {
  const { theme, data, status, error, fetchDashboardData } = useDashboardStore()

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const kpis = data?.kpis || {}

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="content">
        <HeaderBar
          title="Performance Intelligence"
          subtitle="Monitor revenue, growth, and customer engagement across all channels."
          onRefresh={fetchDashboardData}
          loading={status === 'loading'}
        />

        {status === 'loading' && <div className="banner banner-loading">Loading dashboard data...</div>}
        {status === 'error' && <div className="banner banner-error">{error}</div>}

        <section className="kpi-grid">
          <KpiCard icon="💰" label="Total Revenue" value={`$${kpis.revenue?.toLocaleString() ?? '0'}`} meta="+18.3% vs last month" />
          <KpiCard icon="👥" label="Total Customers" value={kpis.customers ?? 0} meta="Stable customer retention" />
          <KpiCard icon="🛒" label="Total Orders" value={kpis.orders ?? 0} meta="Orders trending upward" />
          <KpiCard icon="📈" label="Monthly Growth" value={`${kpis.growth ?? 0}%`} meta="Growth across all regions" />
          <KpiCard icon="🎯" label="Conversion Rate" value={`${kpis.conversion ?? 0}%`} meta="Optimized funnel performance" />
        </section>

        <section className="analytics-grid">
          <ChartCard title="Revenue Trend">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={data?.revenueTrend ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Sales Comparison">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data?.salesComparison ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="target" fill="#a855f7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="actual" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Customer Growth">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={data?.customerGrowth ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="customers" stroke="#2563eb" fill="url(#growthGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Category Distribution">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={data?.categoryDistribution ?? []} dataKey="value" nameKey="category" innerRadius={50} outerRadius={90} paddingAngle={4} stroke="transparent">
                  {data?.categoryDistribution?.map((entry, index) => (
                    <Cell key={`slice-${index}`} fill={['#8b5cf6', '#14b8a6', '#38bdf8', '#f97316', '#facc15'][index % 5]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>

        <section className="reports-panel">
          <div className="report-heading">
            <div>
              <h3>Customer Performance</h3>
              <p>Filter by region, status, and search customer revenue details.</p>
            </div>
            <div className="report-badge">Live update</div>
          </div>
          {status === 'success' && data?.customers ? <DataTable customers={data.customers} /> : null}
          {status === 'success' && data?.customers?.length === 0 && <div className="empty-state">No customer records available.</div>}
        </section>
      </main>
    </div>
  )
}

export default App
