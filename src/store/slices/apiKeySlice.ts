import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface ApiKeyState {
  key: string | null
}

function loadInitialKey(): string | null {
  return localStorage.getItem('llmApiKey')
}

const initialState: ApiKeyState = {
  key: loadInitialKey(),
}

const apiKeySlice = createSlice({
  name: 'apiKey',
  initialState,
  reducers: {
    setKey: (state, action: PayloadAction<string>) => {
      state.key = action.payload
      localStorage.setItem('llmApiKey', action.payload)
    },
    clearKey: (state) => {
      state.key = null
      localStorage.removeItem('llmApiKey')
    },
  },
})

export const { setKey, clearKey } = apiKeySlice.actions
export default apiKeySlice.reducer
