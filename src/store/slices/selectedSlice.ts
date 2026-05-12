import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface SelectedState {
  selectedIds: string[]
}

function loadInitialSelected(): string[] {
  try {
    const raw = localStorage.getItem('selectedCoins')
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function persistSelected(selectedIds: string[]): void {
  localStorage.setItem('selectedCoins', JSON.stringify(selectedIds))
}

const initialState: SelectedState = {
  selectedIds: loadInitialSelected(),
}

const selectedSlice = createSlice({
  name: 'selected',
  initialState,
  reducers: {
    toggleCoin: (state, action: PayloadAction<string>) => {
      const coinId = action.payload
      if (state.selectedIds.includes(coinId)) {
        state.selectedIds = state.selectedIds.filter((id) => id !== coinId)
      } else {
        state.selectedIds.push(coinId)
      }
      persistSelected(state.selectedIds)
    },
    removeCoin: (state, action: PayloadAction<string>) => {
      state.selectedIds = state.selectedIds.filter((id) => id !== action.payload)
      persistSelected(state.selectedIds)
    },
    clearAllSelected: (state) => {
      state.selectedIds = []
      persistSelected(state.selectedIds)
    },
  },
})

export const { toggleCoin, removeCoin, clearAllSelected } = selectedSlice.actions
export default selectedSlice.reducer
