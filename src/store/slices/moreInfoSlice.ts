import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CoinMoreInfo } from '../../types'

interface CachedInfo {
  data: CoinMoreInfo
  fetchedAt: number
}

interface MoreInfoState {
  cache: Record<string, CachedInfo>
}

const CACHE_TTL_MS = 2 * 60 * 1000 // 2 minutes

const initialState: MoreInfoState = {
  cache: {},
}

const moreInfoSlice = createSlice({
  name: 'moreInfo',
  initialState,
  reducers: {
    setCoinInfo: (
      state,
      action: PayloadAction<{ coinId: string; data: CoinMoreInfo }>,
    ) => {
      state.cache[action.payload.coinId] = {
        data: action.payload.data,
        fetchedAt: Date.now(),
      }
    },
  },
  selectors: {
    selectCachedInfo: (state, coinId: string): CoinMoreInfo | null => {
      const entry = state.cache[coinId]
      if (!entry) return null
      if (Date.now() - entry.fetchedAt > CACHE_TTL_MS) return null
      return entry.data
    },
  },
})

export const { setCoinInfo } = moreInfoSlice.actions
export const CACHE_TTL = CACHE_TTL_MS
export default moreInfoSlice.reducer
