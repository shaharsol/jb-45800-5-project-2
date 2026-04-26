import axios, { AxiosError } from "axios";
import type Coin from "../models/coin";
import type DataForRec from "../models/dataForRec";
import type CoinInfo from "../models/coinsInfo";
import { GoogleGenerativeAI, GoogleGenerativeAIError, type Content, type GenerateContentRequest } from "@google/generative-ai";

class CoinsService{
    async getCoins():Promise<Coin[] >{
        try {
            const res = await axios.get<Coin[]>(`${import.meta.env.VITE_LIST_COINS_URL}`, { timeout: 10000 })
            return res.data
        }catch(e){
            console.log(e)
            return []
        }
    }
    async getRateCoin(id:string):Promise<CoinInfo |null | number>{
        try {
            const res = await axios.get<CoinInfo | null>(`${import.meta.env.VITE_BASE_URL}/${id}`, { timeout: 10000 })
            return res.data
        }catch(e: unknown){
            if (e instanceof AxiosError && e.response && e.response.status === 429) {
                return 429;
            }
            return null
        }
    }
    async getCurrentRateCoins(ids:string){
        try {
            const res = await axios.get(`${import.meta.env.VITE_INFO_CURRENCY_RATE}${ids}`, { timeout: 10000 })
            return res.data
        }catch(e: unknown){
            if (e instanceof AxiosError && e.response) {
                return { status: e.response.status, message: e.message };
            }
            return { status: "timeout", message: "Request timeout" };
        }
    }

    async getMarketDataForRec(coinId:string):Promise<DataForRec | null>{
         try{
            const res = await axios.get(`${import.meta.env.VITE_BASE_URL}${coinId}?market_data=true`, { timeout: 10000 })
            return res.data 
        }catch(e){
            console.log(e)
            return null
        }
    }


    
async getRecFromChat(msg: string, apiKEY?: string):Promise<string | number>{
  const key = apiKEY || import.meta.env.VITE_API_KEY;

   const genAI = new GoogleGenerativeAI(key);
   const model = genAI.getGenerativeModel({ model:  "gemini-2.0-flash-lite" });

complete
  const prompt: string = msg;

  const contents: Content[] = [
    {
      role: "user",
      parts: [{ text: prompt }],
    },
  ];


  const request: GenerateContentRequest = {
    contents: contents,
    generationConfig: {
      maxOutputTokens: 500,
      temperature: 0.7,
    },
  };
  try{

  const result = await model.generateContent(request);
  const response =  result.response ;
  
  return response.text()
}
    catch (e: unknown) {

        if (e instanceof GoogleGenerativeAIError) {
            console.log(e)
            return 429;
        }
        return 500;
    }
}
}

const  coinsService = new CoinsService()
export default coinsService