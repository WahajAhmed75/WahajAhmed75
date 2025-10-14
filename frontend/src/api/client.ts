import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

export const api = axios.create({ baseURL })

export const fetchSummary = async () => (await api.get('/summary')).data
export const fetchTrends = async () => (await api.get('/trends/mentions?days=30')).data
export const fetchFeeds = async () => (await api.get('/feeds/latest')).data
export const searchIndicators = async (params: Record<string, string | number | undefined>) => (
  await api.get('/indicators/search', { params })
).data
