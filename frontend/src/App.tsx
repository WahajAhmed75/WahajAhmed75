import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import IndicatorsPage from './pages/IndicatorsPage'
import AlertsPage from './pages/AlertsPage'

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Dark Web Intel</h1>
        <nav className="nav">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/indicators">Indicators</NavLink>
          <NavLink to="/alerts">Alerts</NavLink>
        </nav>
      </aside>
      <main className="content">
        <div className="header">
          <h2>Threat Intelligence Dashboard</h2>
        </div>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/indicators" element={<IndicatorsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
        </Routes>
      </main>
    </div>
  )
}
