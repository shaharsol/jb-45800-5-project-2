import axios from 'axios'
import type { Coin, CoinMarketData } from '../types/coin'
import { fetchCoinGecko, getExchangeRates } from './apiUtils'

const COINGECKO_API = import.meta.env.DEV
  ? '/coingecko'
  : 'https://api.coingecko.com/api/v3'
const CRYPTOCOMPARE_API = import.meta.env.DEV
  ? '/cryptocompare'
  : 'https://min-api.cryptocompare.com/data'

export const getCoins = async (): Promise<Coin[]> => {
  const [usdCoins, rates] = await Promise.all([
    fetchCoinGecko<Coin[]>(
      `${COINGECKO_API}/coins/markets?vs_currency=usd&per_page=100&page=1`
    ),
    getExchangeRates()
  ])

  return usdCoins.map(coin => ({
    ...coin,
    current_price_eur: coin.current_price
      ? parseFloat((coin.current_price * rates.usd_to_eur).toFixed(4))
      : undefined,
    current_price_ils: coin.current_price
      ? parseFloat((coin.current_price * rates.usd_to_ils).toFixed(4))
      : undefined
  }))
}

export const getCoinDetails = async (coinId: string) => {
  return fetchCoinGecko(`${COINGECKO_API}/coins/${coinId}`)
}

export const getCoinDetailsWithMarket = async (
  coinId: string
): Promise<CoinMarketData> => {
  return fetchCoinGecko<CoinMarketData>(
    `${COINGECKO_API}/coins/${coinId}?market_data=true`
  )
}

export const getLivePrices = async (symbols: string) => {
  const response = await axios.get(
    `${CRYPTOCOMPARE_API}/pricemulti?fsyms=${symbols}&tsyms=USD`
  )
  return response.data
}
