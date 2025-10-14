import React, { useEffect, useState } from 'react'
import { searchIndicators } from '../api/client'
import type { Indicator } from '../api/types'

export default function IndicatorsPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [items, setItems] = useState<Indicator[]>([])

  const load = async () => {
    const data = await searchIndicators({ q: query || undefined, type: type || undefined })
    setItems(data.items)
  }

  useEffect(() => { load() }, [])

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
      <div className="card" style={{ display: 'flex', gap: 8 }}>
        <input className="input" placeholder="Search indicators..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All types</option>
          <option value="malware">Malware</option>
          <option value="cve">CVE</option>
          <option value="alias">Alias</option>
        </select>
        <button className="button" onClick={load}>Search</button>
      </div>

      <div className="card">
        <h3>Indicators</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Value</th>
              <th>Context</th>
              <th>First Seen</th>
              <th>Last Seen</th>
              <th>Source</th>
              <th>Severity</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id}>
                <td>{i.type}</td>
                <td>{i.value}</td>
                <td>{i.context}</td>
                <td>{new Date(i.first_seen).toLocaleDateString()}</td>
                <td>{new Date(i.last_seen).toLocaleDateString()}</td>
                <td>{i.source}</td>
                <td><span className={`badge ${i.severity}`}>{i.severity}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
