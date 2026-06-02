export interface Coin {
  id: string
  name: string
  symbol: string
  image: string
  current_price: number
  current_price_eur?: number
  current_price_ils?: number
}

export interface ChartData {
  time: string
  [key: string]: string | number
}

export interface CoinMarketData {
  market_data: {
    current_price: { usd: number }
    market_cap: { usd: number }
    total_volume: { usd: number }
    price_change_percentage_30d_in_currency?: { usd: number }
    price_change_percentage_30d?: number
    price_change_percentage_60d_in_currency?: { usd: number }
    price_change_percentage_200d_in_currency?: { usd: number }
  }
}