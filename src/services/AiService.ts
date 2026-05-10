import axios from 'axios';
import coinsService from './CoinsService';
import type { CoinAiData } from '../models/CoinAiData';

type AiRecommendation = {
    recommendation: string;
    explanation: string;
};

class AiService {
    private getCoinData = async (coinId: string) => {
        return await coinsService.getCoinAiData(coinId);
    }

    private buildPrompt = (coin: CoinAiData): string => {
        const marketData = coin.market_data;

        return `Data:
- current_price_usd: ${marketData.current_price.usd}
- market_cap_usd: ${marketData.market_cap.usd}
- volume_24h_usd: ${marketData.total_volume.usd}
- price_change_percentage_30d_in_currency: ${marketData.price_change_percentage_30d_in_currency.usd}
- price_change_percentage_60d_in_currency: ${marketData.price_change_percentage_60d_in_currency.usd}
- price_change_percentage_200d_in_currency: ${marketData.price_change_percentage_200d_in_currency.usd}
Analyze ${coin.name} cryptocurrency based on above information and give investment recommendation using follow constraint:
Return valid JSON ONLY in the following format:
{
  "recommendation": "BUY/HOLD/AVOID",
  "explanation": "text (max 3 sentences)"
}`;
    };

    getRecommendation = async (coinId: string): Promise<AiRecommendation> => {
        const coinAiData = await this.getCoinData(coinId);
        const prompt = this.buildPrompt(coinAiData);
        const response = await axios.post(import.meta.env.VITE_AI_RECOMMENDATIONS_URL,
            {
                model: import.meta.env.VITE_AI_MODEL,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`
                }
            }
        );

        const content = response.data.choices[0].message.content;
        const cleaned = content.replace(/```json/g, '').replace(/```/g, '');

        return JSON.parse(cleaned);
    }
}

const aiService = new AiService();
export default aiService;