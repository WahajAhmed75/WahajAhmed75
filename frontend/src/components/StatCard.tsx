import React from 'react'

type Props = { title: string; value: number | string }
export const StatCard: React.FC<Props> = ({ title, value }) => (
  <div className="card">
    <h3>{title}</h3>
    <div className="stat">{value}</div>
  </div>
)
