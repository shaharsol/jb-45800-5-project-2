const cache = new Map<string, { data: unknown; timestamp: number }>()
const CACHE_TTL = 60 * 1000

export const getFromCache = <T>(key: string): T | null => {
  const entry = cache.get(key)
  if (!entry) return null
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    cache.delete(key)
    return null
  }
  return entry.data as T
}

export const setInCache = (key: string, data: unknown) => {
  cache.set(key, { data, timestamp: Date.now() })
}

let requestQueue: Array<{
  fn: () => Promise<unknown>
  resolve: (value: unknown) => void
  reject: (reason: unknown) => void
}> = []
let isProcessing = false

const processQueue = async () => {
  if (isProcessing || requestQueue.length === 0) return
  isProcessing = true
  const { fn, resolve, reject } = requestQueue.shift()!
  try {
    resolve(await fn())
  } catch (err) {
    reject(err)
  } finally {
    await new Promise(r => setTimeout(r, 600))
    isProcessing = false
    processQueue()
  }
}

export const enqueue = <T>(fn: () => Promise<T>): Promise<T> => {
  return new Promise((resolve, reject) => {
    requestQueue.push({
      fn: fn as () => Promise<unknown>,
      resolve: resolve as (value: unknown) => void,
      reject
    })
    processQueue()
  })
}

export const fetchCoinGecko = async <T>(url: string): Promise<T> => {
  const cached = getFromCache<T>(url)
  if (cached) return cached
  return enqueue(async () => {
    const response = await fetch(url)
    if (response.status === 429) throw new Error('Rate limited')
    const data = (await response.json()) as T
    setInCache(url, data)
    return data
  })
}

let exchangeRates = { usd_to_eur: 0.92, usd_to_ils: 3.7 }
let ratesLastFetched = 0

export const getExchangeRates = async () => {
  if (Date.now() - ratesLastFetched < 24 * 60 * 60 * 1000) {
    return exchangeRates
  }
  try {
    const response = await fetch(
      'https://api.frankfurter.app/latest?from=USD&to=EUR,ILS'
    )
    const data = await response.json()
    exchangeRates = {
      usd_to_eur: data.rates.EUR,
      usd_to_ils: data.rates.ILS
    }
    ratesLastFetched = Date.now()
  } catch {
    // keep default rates
  }
  return exchangeRates
}
