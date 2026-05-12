export interface Coin {
  id: string
  symbol: string
  name: string
  image: string
}

export interface CoinMoreInfo {
  usd: number
  eur: number
  ils: number
}

export interface CoinMarketData {
  name: string
  current_price_usd: number
  market_cap_usd: number
  volume_24h_usd: number
  price_change_percentage_30d_in_currency: number
  price_change_percentage_60d_in_currency: number
  price_change_percentage_200d_in_currency: number
}
