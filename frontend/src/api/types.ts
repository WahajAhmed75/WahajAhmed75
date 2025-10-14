export type TopItem = { name: string; count: number }

export type SummaryStats = {
  total_mentions: number
  unique_indicators: number
  sources_monitored: number
  new_alerts_24h: number
}

export type SummaryResponse = {
  stats: SummaryStats
  top_malware: TopItem[]
  top_cves: TopItem[]
  top_actors: TopItem[]
}

export type SeriesPoint = { date: string; mentions: number }
export type TrendSeries = { label: string; points: SeriesPoint[] }

export type FeedItem = {
  id: string
  timestamp: string
  source: string
  title: string
  snippet: string
  link: string
}

export type Indicator = {
  id: string
  type: string
  value: string
  context?: string
  first_seen: string
  last_seen: string
  source: string
  severity: 'low' | 'medium' | 'high' | 'critical' | string
}

export type IndicatorsResponse = { total: number; items: Indicator[] }
