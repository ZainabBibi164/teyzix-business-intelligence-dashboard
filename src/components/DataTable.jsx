import { useMemo, useState } from 'react'

const PAGE_SIZE = 5

export default function DataTable({ customers }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState('revenue')
  const [sortDirection, setSortDirection] = useState('desc')
  const [regionFilter, setRegionFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const regions = useMemo(
    () => ['All', ...new Set(customers.map((item) => item.region))],
    [customers],
  )
  const statuses = useMemo(
    () => ['All', ...new Set(customers.map((item) => item.status))],
    [customers],
  )

  const filtered = useMemo(() => {
    let list = customers

    if (search) {
      list = list.filter((row) => row.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (regionFilter !== 'All') {
      list = list.filter((row) => row.region === regionFilter)
    }

    if (statusFilter !== 'All') {
      list = list.filter((row) => row.status === statusFilter)
    }

    return list.sort((a, b) => {
      const valueA = a[sortBy]
      const valueB = b[sortBy]

      if (valueA < valueB) return sortDirection === 'asc' ? -1 : 1
      if (valueA > valueB) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }, [customers, search, regionFilter, statusFilter, sortBy, sortDirection])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageSlice = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
      return
    }

    setSortBy(column)
    setSortDirection('desc')
  }

  return (
    <section className="table-panel">
      <div className="table-controls">
        <div className="search-input">
          <label htmlFor="search">Search customer</label>
          <input
            id="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="By name..."
          />
        </div>

        <div className="filter-row">
          <label>
            Status
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label>
            Region
            <select value={regionFilter} onChange={(event) => setRegionFilter(event.target.value)}>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')}>
                Customer
              </th>
              <th onClick={() => handleSort('revenue')}>
                Revenue
              </th>
              <th onClick={() => handleSort('orders')}>
                Orders
              </th>
              <th>Status</th>
              <th>Region</th>
            </tr>
          </thead>
          <tbody>
            {pageSlice.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>${row.revenue.toLocaleString()}</td>
                <td>{row.orders}</td>
                <td>{row.status}</td>
                <td>{row.region}</td>
              </tr>
            ))}
            {pageSlice.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-row">
                  No matching customer records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination-row">
        <p>
          Showing {pageSlice.length} of {filtered.length} records
        </p>
        <div className="pagination-actions">
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>
            Previous
          </button>
          <span>
            Page {currentPage} of {pageCount}
          </span>
          <button type="button" onClick={() => setPage((p) => Math.min(pageCount, p + 1))} disabled={currentPage === pageCount}>
            Next
          </button>
        </div>
      </div>
    </section>
  )
}
