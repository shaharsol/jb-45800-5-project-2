import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { getCoinMarketData } from '../services/coinGeckoService'
import { getAiRecommendation } from '../services/llmService'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearKey, setKey } from '../store/slices/apiKeySlice'
import { fetchCoins } from '../store/slices/coinsSlice'
import type { CoinMarketData } from '../types'
import './Recommendations.css'

interface Recommendation {
  coinName: string
  text: string
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function Recommendations() {
  const dispatch = useAppDispatch()
  const apiKey = useAppSelector((s) => s.apiKey.key)
  const selectedIds = useAppSelector((s) => s.selected.selectedIds)
  const coins = useAppSelector((s) => s.coins.list)
  const coinsLoading = useAppSelector((s) => s.coins.loading)

  useEffect(() => {
    void dispatch(fetchCoins())
  }, [dispatch])

  const selectedCoins = coins.filter((c) => selectedIds.includes(c.id))

  const [selectedCoinId, setSelectedCoinId] = useState('')
  const [results, setResults] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [keyInput, setKeyInput] = useState('')
  const [showKeyForm, setShowKeyForm] = useState(false)

  const promptForKey = useCallback(() => {
    setShowKeyForm(true)
  }, [])

  const handleSaveKey = useCallback(() => {
    if (keyInput.trim()) {
      dispatch(setKey(keyInput.trim()))
      setShowKeyForm(false)
      setKeyInput('')
    }
  }, [keyInput, dispatch])

  const handleDeleteKey = useCallback(() => {
    dispatch(clearKey())
    setShowKeyForm(false)
    setKeyInput('')
  }, [dispatch])

  const handleGetRecommendation = useCallback(async () => {
    if (!apiKey) {
      promptForKey()
      return
    }

    const coinIds = selectedCoinId
      ? [selectedCoinId]
      : selectedCoins.map((c) => c.id)

    if (coinIds.length === 0) return

    setLoading(true)
    setError(null)
    setResults([])

    try {
      const marketDataList: CoinMarketData[] = []
      for (let i = 0; i < coinIds.length; i++) {
        if (i > 0) await delay(1500)
        const data = await getCoinMarketData(coinIds[i])
        marketDataList.push(data)
      }

      const recommendations = await Promise.all(
        marketDataList.map(async (md) => {
          const text = await getAiRecommendation(apiKey, md)
          return { coinName: md.name, text }
        }),
      )

      setResults(recommendations)
    } catch (err: unknown) {
      let msg = 'Failed to get recommendations. Please try again.'
      if (axios.isAxiosError(err)) {
        const status = err.response?.status
        const responseMsg = err.response?.data?.error?.message as
          | string
          | undefined
        if (status === 400 || status === 401 || status === 403) {
          msg = `Invalid API key (${status}). Please update your key and try again.`
          promptForKey()
        } else if (status === 429) {
          msg =
            'Rate limited. Please wait a minute and try again.'
        } else {
          msg = `Error ${status ?? 'network'}: ${responseMsg ?? (err instanceof Error ? err.message : 'unknown')}`
        }
      } else if (err instanceof Error) {
        msg = `Error: ${err.message}`
      }
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [apiKey, selectedCoinId, selectedCoins, promptForKey])

  if (coinsLoading) {
    return (
      <div className="recs-loading">
        <span className="spinner" aria-label="Loading" />
        <p>Loading coin data…</p>
      </div>
    )
  }

  if (selectedCoins.length === 0) {
    return (
      <section className="recs-empty">
        <div className="empty-icon">🤖</div>
        <h2>No Coins Selected</h2>
        <p>
          Go to the{' '}
          <Link to="/" className="link-accent">
            Home page
          </Link>{' '}
          and toggle on up to 5 coins to get AI recommendations here.
        </p>
      </section>
    )
  }

  return (
    <section className="recs-page">
      <h2 className="page-title">AI Recommendations</h2>

      <div className="recs-controls">
        <div className="recs-key-status">
          {apiKey ? (
            <span className="key-badge key-badge--set">
              API Key set
              <button type="button" className="btn-link" onClick={promptForKey}>
                Change
              </button>
              <button
                type="button"
                className="btn-link btn-link--danger"
                onClick={handleDeleteKey}
              >
                Delete
              </button>
            </span>
          ) : (
            <button type="button" className="btn-primary" onClick={promptForKey}>
              Set OpenAI API Key
            </button>
          )}
        </div>

        {showKeyForm && (
          <div className="key-form">
            <input
              type="password"
              className="key-input"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Enter your OpenAI API key (sk-...)"
              onKeyDown={(e) => e.key === 'Enter' && handleSaveKey()}
            />
            <button type="button" className="btn-primary" onClick={handleSaveKey}>
              Save Key
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => setShowKeyForm(false)}
            >
              Cancel
            </button>
          </div>
        )}

        <div className="recs-coin-list">
          <p className="recs-label">
            Select a coin or get recommendations for all:
          </p>
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="coin"
                value=""
                checked={selectedCoinId === ''}
                onChange={() => setSelectedCoinId('')}
              />
              <span>All selected coins</span>
            </label>
            {selectedCoins.map((c) => (
              <label key={c.id} className="radio-option">
                <input
                  type="radio"
                  name="coin"
                  value={c.id}
                  checked={selectedCoinId === c.id}
                  onChange={() => setSelectedCoinId(c.id)}
                />
                <img src={c.image} alt={c.name} className="radio-coin-img" />
                <span>
                  {c.symbol} — {c.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="btn-primary btn-get-rec"
          onClick={() => void handleGetRecommendation()}
          disabled={loading}
        >
          {loading ? 'Analyzing…' : 'Get Recommendation'}
        </button>
      </div>

      {error && <p className="recs-error">{error}</p>}

      {loading && (
        <div className="recs-loading">
          <span className="spinner" aria-label="Loading" />
          <p>Fetching market data and consulting AI…</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="recs-results">
          {results.map((r) => (
            <div key={r.coinName} className="rec-card">
              <h3 className="rec-coin-name">{r.coinName}</h3>
              <p className="rec-text" dir="auto">
                {r.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Recommendations
