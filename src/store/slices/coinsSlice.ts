import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { getMarkets } from '../../services/coinGeckoService'
import type { Coin } from '../../types'
import type { RootState } from '../index'

interface CoinsState {
  list: Coin[]
  loading: boolean
  error: string | null
}

const initialState: CoinsState = {
  list: [],
  loading: false,
  error: null,
}

export const fetchCoins = createAsyncThunk<Coin[], void, { state: RootState }>(
  'coins/fetchCoins',
  async () => {
    return await getMarkets()
  },
  {
    condition: (_, { getState }) => {
      const { coins } = getState()
      // Allow refetch if there was an error; skip if already loaded or loading
      if (coins.loading) return false
      if (coins.list.length > 0) return false
      return true
    },
  },
)

const coinsSlice = createSlice({
  name: 'coins',
  initialState,
  reducers: {
    setCoins: (state, action: PayloadAction<Coin[]>) => {
      state.list = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoins.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCoins.fulfilled, (state, action) => {
        state.list = action.payload
        state.loading = false
      })
      .addCase(fetchCoins.rejected, (state) => {
        state.loading = false
        state.error = 'Failed to fetch coins. Please try again.'
      })
  },
})

export const { setCoins, setLoading, setError } = coinsSlice.actions
export default coinsSlice.reducer
