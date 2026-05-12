import { configureStore } from '@reduxjs/toolkit'
import apiKeyReducer from './slices/apiKeySlice'
import coinsReducer from './slices/coinsSlice'
import moreInfoReducer from './slices/moreInfoSlice'
import searchReducer from './slices/searchSlice'
import selectedReducer from './slices/selectedSlice'

export const store = configureStore({
  reducer: {
    coins: coinsReducer,
    selected: selectedReducer,
    search: searchReducer,
    apiKey: apiKeyReducer,
    moreInfo: moreInfoReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
