import axios from "axios";

class CryptoCompareService {

    getPrices = async (symbols: string[]): Promise<Record<string, { USD: number }>> => {
        const res = await axios.get(`${import.meta.env.VITE_CRYPTO_DATA_URL}/pricemulti`, {
            params: {
                fsyms: symbols.join(','),
                tsyms: 'USD',
            },
        });

        return res.data;
    };
}
const cryptoCompareService = new CryptoCompareService();
export default cryptoCompareService;