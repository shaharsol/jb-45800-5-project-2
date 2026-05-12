import { useEffect, useState } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router-dom'
import { getLivePrices } from '../services/cryptoCompareService'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchCoins } from '../store/slices/coinsSlice'
import './Reports.css'

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#ef4444', '#8b5cf6']
const MAX_POINTS = 30

interface DataPoint {
  time: string
  [symbol: string]: string | number
}

function LiveChart({ symbolsKey }: { symbolsKey: string }) {
  const [data, setData] = useState<DataPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const syms = symbolsKey.split(',')
    let active = true

    const tick = async () => {
      try {
        const prices = await getLivePrices(syms)
        if (!active) return
        setError(null)
        setLoading(false)
        setData((prev) => {
          const now = new Date()
          const time = `${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
          const point: DataPoint = { time }
          for (const s of syms) {
            point[s] = prices[s.toUpperCase()] ?? 0
          }
          const next = [...prev, point]
          return next.length > MAX_POINTS ? next.slice(-MAX_POINTS) : next
        })
      } catch {
        if (!active) return
        setLoading(false)
        setError('Failed to fetch live prices. Retrying…')
      }
    }

    void tick()
    const id = setInterval(() => void tick(), 1000)

    return () => {
      active = false
      clearInterval(id)
    }
  }, [symbolsKey])

  const syms = symbolsKey.split(',')

  return (
    <section className="reports-page">
      <h2 className="page-title">
        Live Reports — {syms.join(', ')} to USD
      </h2>

      {error && <p className="reports-error">{error}</p>}

      {loading && (
        <div className="reports-loading">
          <span className="spinner" aria-label="Loading" />
          <p>Connecting to live feed…</p>
        </div>
      )}

      {!loading && (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '0.5rem',
                  color: '#f8fafc',
                }}
              />
              <Legend />
              {syms.map((sym, i) => (
                <Line
                  key={sym}
                  type="monotone"
                  dataKey={sym}
                  stroke={COLORS[i % COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

function Reports() {
  const dispatch = useAppDispatch()
  const selectedIds = useAppSelector((s) => s.selected.selectedIds)
  const coins = useAppSelector((s) => s.coins.list)
  const coinsLoading = useAppSelector((s) => s.coins.loading)

  useEffect(() => {
    void dispatch(fetchCoins())
  }, [dispatch])

  const selectedCoins = coins.filter((c) => selectedIds.includes(c.id))
  const symbolsKey = selectedCoins.map((c) => c.symbol).join(',')

  if (coinsLoading) {
    return (
      <div className="reports-loading">
        <span className="spinner" aria-label="Loading" />
        <p>Loading coin data…</p>
      </div>
    )
  }

  if (selectedCoins.length === 0) {
    return (
      <section className="reports-empty">
        <div className="empty-icon">📊</div>
        <h2>No Coins Selected</h2>
        <p>
          Go to the{' '}
          <Link to="/" className="link-accent">
            Home page
          </Link>{' '}
          and toggle on up to 5 coins to see live price charts here.
        </p>
      </section>
    )
  }

  return <LiveChart key={symbolsKey} symbolsKey={symbolsKey} />
}

export default Reports
