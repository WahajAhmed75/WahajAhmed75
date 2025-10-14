import React from 'react'
import { useEffect, useState } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { fetchSummary, fetchTrends, fetchFeeds } from '../api/client'
import type { SummaryResponse, TrendSeries, FeedItem } from '../api/types'
import { StatCard } from '../components/StatCard'
import { TopList } from '../components/TopList'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function DashboardPage() {
  const [summary, setSummary] = useState<SummaryResponse | null>(null)
  const [trends, setTrends] = useState<TrendSeries[]>([])
  const [feeds, setFeeds] = useState<FeedItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [s, t, f] = await Promise.all([fetchSummary(), fetchTrends(), fetchFeeds()])
        setSummary(s)
        setTrends(t)
        setFeeds(f)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading || !summary) return <div>Loading...</div>

  const labels = trends[0]?.points.map((p) => p.date) ?? []
  const data = {
    labels,
    datasets: trends.map((series, idx) => ({
      label: series.label,
      data: series.points.map((p) => p.mentions),
      borderColor: ['#2563eb', '#16a34a', '#f59e0b'][idx % 3],
      backgroundColor: 'transparent'
    }))
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
      <div className="grid cols-4">
        <StatCard title="Total Mentions" value={summary.stats.total_mentions} />
        <StatCard title="Unique Indicators" value={summary.stats.unique_indicators} />
        <StatCard title="Sources Monitored" value={summary.stats.sources_monitored} />
        <StatCard title="New Alerts (24h)" value={summary.stats.new_alerts_24h} />
      </div>

      <div className="card">
        <h3>Mentions Over Time</h3>
        <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} height={220} />
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
        <TopList title="Top Malware" items={summary.top_malware} />
        <TopList title="Top CVEs" items={summary.top_cves} />
        <TopList title="Top Actors" items={summary.top_actors} />
      </div>

      <div className="card">
        <h3>Latest Feed</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Source</th>
              <th>Title</th>
              <th>Snippet</th>
            </tr>
          </thead>
          <tbody>
            {feeds.map((f) => (
              <tr key={f.id}>
                <td>{new Date(f.timestamp).toLocaleString()}</td>
                <td>{f.source}</td>
                <td><a href={f.link} target="_blank" rel="noreferrer">{f.title}</a></td>
                <td>{f.snippet}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
