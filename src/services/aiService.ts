const parseNumber = (value: string | undefined) => {
  if (!value) return null
  const normalized = value
    .toString()
    .replace(/,/g, '')
    .replace(/\$/g, '')
  const parsed = parseFloat(normalized)
  return Number.isFinite(parsed) ? parsed : null
}

const generateLocalRecommendation = (prompt: string) => {
  const usdMatch = prompt.match(/current_price_usd:\s*([0-9.,-]+)/i)
  const marketCapMatch = prompt.match(/market_cap_usd:\s*([0-9.,-]+)/i)
  const change30dMatch = prompt.match(
    /price_change_percentage_30d_in_currency:\s*([0-9.,-]+)/i
  )
  const change200dMatch = prompt.match(
    /price_change_percentage_200d_in_currency:\s*([0-9.,-]+)/i
  )

  const price = parseNumber(usdMatch?.[1])
  const marketCap = parseNumber(marketCapMatch?.[1])
  const change30d = parseNumber(change30dMatch?.[1])
  const change200d = parseNumber(change200dMatch?.[1])

  let decision = 'DO NOT BUY'
  let reason =
    'The coin shows unclear momentum and higher risk at the moment.'

  if (
    marketCap != null &&
    marketCap > 10_000_000_000 &&
    change30d != null &&
    change30d > 3
  ) {
    decision = 'BUY'
    reason =
      'The cryptocurrency has meaningful market size and recent positive momentum, so it looks more attractive now.'
  } else if (change30d != null && change30d > 10) {
    decision = 'BUY'
    reason =
      'The asset has strong upward momentum in the last 30 days, making it a better buying candidate.'
  } else if (
    change200d != null &&
    change200d > 20 &&
    change30d != null &&
    change30d > 0
  ) {
    decision = 'BUY'
    reason =
      'Long-term performance is positive and the recent trend is upward, supporting a buy recommendation.'
  } else if (change30d != null && change30d < -10) {
    decision = 'DO NOT BUY'
    reason =
      'The asset has fallen significantly lately, which increases downside risk right now.'
  } else if (
    marketCap != null &&
    marketCap < 500_000_000 &&
    change30d != null &&
    change30d < 0
  ) {
    decision = 'DO NOT BUY'
    reason =
      'Small market cap combined with recent negative momentum makes this coin riskier.'
  } else if (price != null) {
    decision = 'DO NOT BUY'
    reason =
      'The data is mixed, so it is safer to avoid buying until the trend is clearer.'
  }

  return `${decision}\n${reason}`
}

export const getAIRecommendation = async (prompt: string) => {
  try {
    return generateLocalRecommendation(prompt)
  } catch (error) {
    console.log(error)
    throw error
  }
}
