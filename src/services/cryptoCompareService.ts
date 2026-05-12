import axios from 'axios'

export async function getLivePrices(
  symbols: string[],
): Promise<Record<string, number>> {
  if (symbols.length === 0) return {}

  const fsyms = symbols.join(',')
  const res = await axios.get(
    `https://min-api.cryptocompare.com/data/pricemulti?tsyms=USD&fsyms=${fsyms}`,
  )

  const result: Record<string, number> = {}
  for (const sym of symbols) {
    const key = sym.toUpperCase()
    result[key] = res.data[key]?.USD ?? 0
  }
  return result
}
