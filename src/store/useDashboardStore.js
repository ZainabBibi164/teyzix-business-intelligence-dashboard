import axios from 'axios'
import { create } from 'zustand'

const STORAGE_KEY = 'teyzix-theme'

const initialTheme = localStorage.getItem(STORAGE_KEY) || 'light'

const useDashboardStore = create((set) => ({
  theme: initialTheme,
  data: null,
  status: 'idle',
  error: null,
  refreshId: 0,
  setTheme: (theme) => {
    localStorage.setItem(STORAGE_KEY, theme)
    set({ theme })
  },
  fetchDashboardData: async () => {
    set({ status: 'loading', error: null })

    try {
      const response = await axios.get('/mock-api/dashboard.json')
      const data = response.data
      set({ data, status: 'success', error: null })
    } catch (error) {
      set({ status: 'error', error: error.message || 'Unable to load dashboard data.' })
    }
  },
  refreshDashboard: () => set((state) => ({ refreshId: state.refreshId + 1 }))
}))

export default useDashboardStore
