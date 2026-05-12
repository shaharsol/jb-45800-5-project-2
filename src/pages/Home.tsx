import { useCallback, useEffect, useMemo, useState } from 'react'
import CoinCard from '../components/CoinCard/CoinCard'
import MaxCoinsDialog from '../components/MaxCoinsDialog/MaxCoinsDialog'
import MoreInfoModal from '../components/MoreInfoPanel/MoreInfoPanel'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchCoins } from '../store/slices/coinsSlice'
import type { Coin } from '../types'
import './Home.css'

function Home() {
  const dispatch = useAppDispatch()
  const coins = useAppSelector((s) => s.coins.list)
  const loading = useAppSelector((s) => s.coins.loading)
  const error = useAppSelector((s) => s.coins.error)
  const query = useAppSelector((s) => s.search.query)
  const selectedIds = useAppSelector((s) => s.selected.selectedIds)

  const [moreInfoCoin, setMoreInfoCoin] = useState<Coin | null>(null)
  const [pendingCoinId, setPendingCoinId] = useState<string | null>(null)

  useEffect(() => {
    void dispatch(fetchCoins())
  }, [dispatch])

  const filtered = useMemo(
    () =>
      coins.filter(
        (coin) =>
          coin.symbol.toLowerCase().includes(query.toLowerCase()) ||
          coin.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [coins, query],
  )

  const handleMoreInfo = useCallback((coin: Coin) => {
    setMoreInfoCoin(coin)
  }, [])

  const handleCloseMoreInfo = useCallback(() => {
    setMoreInfoCoin(null)
  }, [])

  const handleMaxExceeded = useCallback((coinId: string) => {
    setPendingCoinId(coinId)
  }, [])

  const handleCloseMaxDialog = useCallback(() => {
    setPendingCoinId(null)
  }, [])

  if (loading) {
    return (
      <div className="home-loading">
        <span className="spinner" aria-label="Loading" />
        <p>Fetching 100 cryptocurrencies…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="home-error">
        <span className="error-icon">⚠</span>
        <p>{error}</p>
        <button
          type="button"
          className="btn-retry"
          onClick={() => void dispatch(fetchCoins())}
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <section>
      <div className="home-header">
        <h2 className="page-title">Top 100 Cryptocurrencies</h2>
        {selectedIds.length > 0 && (
          <span className="selected-count">
            {selectedIds.length} / 5 selected
          </span>
        )}
      </div>

      {query && filtered.length === 0 && (
        <p className="home-message">No coins match &ldquo;{query}&rdquo;</p>
      )}

      <div className="coin-grid">
        {filtered.map((coin) => (
          <CoinCard
            key={coin.id}
            coin={coin}
            onMoreInfo={handleMoreInfo}
            onMaxExceeded={handleMaxExceeded}
          />
        ))}
      </div>

      {moreInfoCoin && (
        <MoreInfoModal coin={moreInfoCoin} onClose={handleCloseMoreInfo} />
      )}

      {pendingCoinId && (
        <MaxCoinsDialog
          pendingCoinId={pendingCoinId}
          onClose={handleCloseMaxDialog}
        />
      )}
    </section>
  )
}

export default Home
