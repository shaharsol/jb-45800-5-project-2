import axios from 'axios'
import type { CoinMarketData } from '../types'

function buildPrompt(coin: CoinMarketData): string {
  return `Based only on the following crypto market data, return a short investment-style recommendation.

Include:
1. Verdict: BUY / DON'T BUY / NEUTRAL
2. A clear explanatory paragraph (2-3 sentences) explaining your reasoning.

Do not invent data. Base your analysis only on what is provided.

Data for ${coin.name}:
- Current Price (USD): $${coin.current_price_usd.toLocaleString()}
- Market Cap (USD): $${coin.market_cap_usd.toLocaleString()}
- 24h Volume (USD): $${coin.volume_24h_usd.toLocaleString()}
- 30-day price change: ${coin.price_change_percentage_30d_in_currency.toFixed(2)}%
- 60-day price change: ${coin.price_change_percentage_60d_in_currency.toFixed(2)}%
- 200-day price change: ${coin.price_change_percentage_200d_in_currency.toFixed(2)}%

Format your response exactly as:
Verdict: [BUY / DON'T BUY / NEUTRAL]
Explanation: [your reasoning]`
}

export async function getAiRecommendation(
  apiKey: string,
  coin: CoinMarketData,
): Promise<string> {
  const prompt = buildPrompt(coin)

  const res = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    },
  )

  return (
    res.data.choices?.[0]?.message?.content ?? 'No recommendation received.'
  )
}
