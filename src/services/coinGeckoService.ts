import axios from 'axios'
import type { Coin, CoinMarketData, CoinMoreInfo } from '../types'

const BASE = 'https://api.coingecko.com/api/v3'

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function fetchWithRetry<T>(
  fn: () => Promise<T>,
  retries = 3,
  baseDelay = 5000,
): Promise<T> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn()
    } catch (err: unknown) {
      const is429 =
        axios.isAxiosError(err) && err.response?.status === 429
      if (!is429 || attempt === retries) throw err
      const wait = baseDelay * (attempt + 1) // 5s, 10s, 15s
      await delay(wait)
    }
  }
  throw new Error('Max retries reached')
}

export async function getMarkets(): Promise<Coin[]> {
  const res = await fetchWithRetry(() =>
    axios.get(`${BASE}/coins/markets?vs_currency=usd&per_page=100&page=1`),
  )

  return res.data.map(
    (c: { id: string; symbol: string; name: string; image: string }) => ({
      id: c.id,
      symbol: c.symbol.toUpperCase(),
      name: c.name,
      image: c.image,
    }),
  )
}

export async function getCoinDetails(id: string): Promise<CoinMoreInfo> {
  const res = await fetchWithRetry(() =>
    axios.get(`${BASE}/coins/${id}`),
  )
  const prices = res.data.market_data?.current_price ?? {}
  return {
    usd: prices.usd ?? 0,
    eur: prices.eur ?? 0,
    ils: prices.ils ?? 0,
  }
}

export async function getCoinMarketData(id: string): Promise<CoinMarketData> {
  const res = await fetchWithRetry(() =>
    axios.get(`${BASE}/coins/${id}?market_data=true`),
  )
  const d = res.data
  const md = d.market_data ?? {}
  return {
    name: d.name ?? id,
    current_price_usd: md.current_price?.usd ?? 0,
    market_cap_usd: md.market_cap?.usd ?? 0,
    volume_24h_usd: md.total_volume?.usd ?? 0,
    price_change_percentage_30d_in_currency: md.price_change_percentage_30d_in_currency?.usd ?? 0,
    price_change_percentage_60d_in_currency: md.price_change_percentage_60d_in_currency?.usd ?? 0,
    price_change_percentage_200d_in_currency: md.price_change_percentage_200d_in_currency?.usd ?? 0,
  }
}
