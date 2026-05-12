import { useCallback, useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { removeCoin, toggleCoin } from '../../store/slices/selectedSlice'
import './MaxCoinsDialog.css'

interface MaxCoinsDialogProps {
  pendingCoinId: string
  onClose: () => void
}

function MaxCoinsDialog({ pendingCoinId, onClose }: MaxCoinsDialogProps) {
  const dispatch = useAppDispatch()
  const selectedIds = useAppSelector((s) => s.selected.selectedIds)
  const coins = useAppSelector((s) => s.coins.list)

  const selectedCoins = coins.filter((c) => selectedIds.includes(c.id))
  const pendingCoin = coins.find((c) => c.id === pendingCoinId)

  const [removeId, setRemoveId] = useState('')

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const handleConfirm = useCallback(() => {
    if (!removeId) return
    dispatch(removeCoin(removeId))
    dispatch(toggleCoin(pendingCoinId))
    onClose()
  }, [removeId, pendingCoinId, dispatch, onClose])

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-content">
        <h2 className="modal-title">Maximum 5 Coins Reached</h2>

        <p className="modal-desc">
          You want to add{' '}
          <strong>{pendingCoin?.name ?? pendingCoinId}</strong>, but you
          already have 5 coins selected. Choose one to remove:
        </p>

        <div className="modal-coin-list">
          {selectedCoins.map((c) => (
            <label
              key={c.id}
              className={`modal-coin-option${removeId === c.id ? ' modal-coin-option--selected' : ''}`}
            >
              <input
                type="radio"
                name="removeCoin"
                value={c.id}
                checked={removeId === c.id}
                onChange={() => setRemoveId(c.id)}
              />
              <img src={c.image} alt={c.name} className="modal-coin-img" />
              <span className="modal-coin-symbol">{c.symbol}</span>
              <span className="modal-coin-name">{c.name}</span>
            </label>
          ))}
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn-modal-confirm"
            onClick={handleConfirm}
            disabled={!removeId}
          >
            {removeId
              ? `Remove & Add ${pendingCoin?.symbol ?? ''}`
              : 'Select a coin to remove'}
          </button>
          <button type="button" className="btn-modal-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default MaxCoinsDialog
