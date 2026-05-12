import { useCallback } from 'react'
import type { Coin } from '../../types'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { toggleCoin } from '../../store/slices/selectedSlice'
import './CoinCard.css'

interface CoinCardProps {
  coin: Coin
  onMoreInfo: (coin: Coin) => void
  onMaxExceeded: (coinId: string) => void
}

const MAX_SELECTED = 5

function CoinCard({ coin, onMoreInfo, onMaxExceeded }: CoinCardProps) {
  const dispatch = useAppDispatch()
  const selectedIds = useAppSelector((s) => s.selected.selectedIds)
  const isSelected = selectedIds.includes(coin.id)
  const atMax = selectedIds.length >= MAX_SELECTED && !isSelected

  const handleToggle = useCallback(() => {
    if (atMax) {
      onMaxExceeded(coin.id)
      return
    }
    dispatch(toggleCoin(coin.id))
  }, [atMax, coin.id, dispatch, onMaxExceeded])

  const handleMoreInfo = useCallback(() => {
    onMoreInfo(coin)
  }, [coin, onMoreInfo])

  return (
    <article className={`coin-card${isSelected ? ' coin-card--selected' : ''}`}>
      <div className="coin-head">
        <img
          src={coin.image}
          alt={`${coin.name} icon`}
          className="coin-image"
          loading="lazy"
        />
        <div className="coin-title">
          <h3 className="coin-symbol">{coin.symbol}</h3>
          <p className="coin-name">{coin.name}</p>
        </div>
        {isSelected && <span className="coin-badge">✓</span>}
      </div>

      <div className="coin-actions">
        <button type="button" className="btn-info" onClick={handleMoreInfo}>
          More Info
        </button>

        <button
          type="button"
          className={`coin-toggle${isSelected ? ' coin-toggle--on' : ''}${atMax ? ' coin-toggle--max' : ''}`}
          onClick={handleToggle}
          aria-pressed={isSelected}
          title={
            atMax
              ? `Max ${MAX_SELECTED} coins — click to swap`
              : isSelected
                ? 'Remove from dashboard'
                : 'Add to dashboard'
          }
        >
          <span className="toggle-track">
            <span className="toggle-thumb" />
          </span>
        </button>
      </div>
    </article>
  )
}

export default CoinCard
