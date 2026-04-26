import axios from 'axios';
import type Coin from '../models/Coin';

class CoinsService {
    getCoins = async (): Promise<Coin[]> => {
        const res = await axios.get<Coin[]>(`${import.meta.env.VITE_COINS_DATA_URL}/markets`, { params: { vs_currency: 'usd' }, });

        return res.data;
    }

    getCoinDetails = async (id: string) => {
        const res = await axios.get(`${import.meta.env.VITE_COINS_DATA_URL}/${id}`);
        return res.data;
    };
};

const coinsService = new CoinsService();
export default coinsService;