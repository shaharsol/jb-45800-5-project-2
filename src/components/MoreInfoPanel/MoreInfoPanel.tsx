import { useCallback, useEffect, useRef, useState } from 'react'
import { getCoinDetails } from '../../services/coinGeckoService'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setCoinInfo } from '../../store/slices/moreInfoSlice'
import type { Coin, CoinMoreInfo } from '../../types'
import './MoreInfoPanel.css'

const CACHE_TTL_MS = 2 * 60 * 1000

interface MoreInfoModalProps {
  coin: Coin
  onClose: () => void
}

function MoreInfoModal({ coin, onClose }: MoreInfoModalProps) {
  const dispatch = useAppDispatch()
  const cached = useAppSelector((s) => {
    const entry = s.moreInfo.cache[coin.id]
    if (!entry) return null
    if (Date.now() - entry.fetchedAt > CACHE_TTL_MS) return null
    return entry.data
  })

  const [info, setInfo] = useState<CoinMoreInfo | null>(cached)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  const fetchInfo = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getCoinDetails(coin.id)
      dispatch(setCoinInfo({ coinId: coin.id, data }))
      setInfo(data)
    } catch {
      setError('Failed to load price data.')
    } finally {
      setLoading(false)
    }
  }, [coin.id, dispatch])

  useEffect(() => {
    if (!cached) {
      void fetchInfo()
    }
  }, [cached, fetchInfo])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    modalRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const fmt = (value: number, sym: string) =>
    `${sym}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}`

  return (
    <div className="info-backdrop" onClick={onClose}>
      <div
        className="info-modal"
        onClick={(e) => e.stopPropagation()}
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${coin.name} price details`}
      >
        <button
          type="button"
          className="info-close"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <div className="info-header">
          <img src={coin.image} alt="" className="info-coin-img" />
          <div>
            <h2 className="info-symbol">{coin.symbol}</h2>
            <p className="info-name">{coin.name}</p>
          </div>
        </div>

        {loading && (
          <div className="info-loading">
            <span className="info-spinner" />
            Loading prices…
          </div>
        )}

        {error && !loading && (
          <div className="info-error">
            <p>{error}</p>
            <button
              type="button"
              className="info-retry"
              onClick={() => void fetchInfo()}
            >
              Retry
            </button>
          </div>
        )}

        {info && !loading && (
          <div className="info-prices">
            <div className="info-price-row">
              <span className="info-price-label">USD</span>
              <span className="info-price-value">{fmt(info.usd, '$')}</span>
            </div>
            <div className="info-price-row">
              <span className="info-price-label">EUR</span>
              <span className="info-price-value">{fmt(info.eur, '€')}</span>
            </div>
            <div className="info-price-row">
              <span className="info-price-label">ILS</span>
              <span className="info-price-value">{fmt(info.ils, '₪')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MoreInfoModal
