import React from 'react'
import type { TopItem } from '../api/types'

type Props = { title: string; items: TopItem[] }
export const TopList: React.FC<Props> = ({ title, items }) => (
  <div className="card">
    <h3>{title}</h3>
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Mentions</th>
        </tr>
      </thead>
      <tbody>
        {items.map((i) => (
          <tr key={i.name}>
            <td>{i.name}</td>
            <td>{i.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
