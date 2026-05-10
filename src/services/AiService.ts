import axios from 'axios';
import coinsService from './CoinsService';
import type { CoinAiData } from '../models/CoinAiData';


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
Analyze ${coin.name} cryptocurrency based on above information and give investment recommendation using follow constraints:
1. Recommendation: BUY / HOLD / AVOID
2. Short explanation (max 3 sentences)`;
    };

    getRecommendation = async (coinId: string): Promise<string> => {
        const coinAiData = await this.getCoinData(coinId);
        const prompt = this.buildPrompt(coinAiData);
        const response = await axios.post(import.meta.env.VITE_AI_RECOMMENDATIONS_URL,
            {
                model: 'gemini-2.0-flash',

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

                    Authorization:
                        `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`
                }
            }
        );
        return response.data.choices[0].message.content;
    }
}

const aiService = new AiService();
export default aiService;