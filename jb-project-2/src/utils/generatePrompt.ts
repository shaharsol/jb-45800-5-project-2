import coinsService from "../services/coinsService";

export default async function generatePrompt(coinId: string):Promise<string | null> {
    const res = await coinsService.getMarketDataForRec(coinId);
    if (!res) return null;
    const {
      name,
      market_data: {
        current_price,
        market_cap,
        total_volume,
        price_change_percentage_30d,
        price_change_percentage_60d,
        price_change_percentage_200d,
      },
    } = res;

    return `"Act as a senior crypto market analyst. I will provide you with the latest market data for a specific cryptocurrency. Based on this data, provide a professional Buy, Hold, or Sell recommendation followed by a concise technical justification.
    Project Name: ${name}
    Current Market Price: $${current_price.usd}
    Market Capitalization: $${market_cap.usd}
    24h Trading Volume: $${total_volume.usd}
    30-Day Price Performance: ${price_change_percentage_30d}%
    60-Day Price Performance: ${price_change_percentage_60d}%
    200-Day Price Performance: ${price_change_percentage_200d}%
    Your Output Structure:
    Recommendation: State clearly if it's a BUY, HOLD, or SELL.
    Analysis: Provide a brief (3-5 sentences) analysis focusing on the momentum. Contrast the short-term (30d) vs. long-term (200d) trends and mention if the volume supports the current price action.
    Risk Assessment: One sentence regarding the volatility based on the provided percentage changes.
    Coin Data to Analyze:
    Disclaimer: End with: 'This analysis is for educational purposes only and does not constitute financial advice."Respond in plain text without bolding, asterisks, or headers. Do not use the format 'Recommendation: BUY Analysis:'. Start your response immediately with the analysis itself."'"`;
  }