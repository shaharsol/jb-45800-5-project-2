// import type CoinInfo from "../models/coinsInfo";

// export const isValidCoinInfo = (data: unknown): data is CoinInfo => {
//   if(typeof data !== 'object' || data === null){
//     return false
//   }
//   return (
//     'symbol' in data &&
//     'market_data' in data &&
//     data.market_data != null && 
//     typeof data.market_data === 'object' &&
//     'current_price' in data.market_data
//   );
    //   symbol:string
    // market_data: {
    // current_price: {
    //     eur:number,
    //     usd:number,
    //     ils:number
    // }
  // if (!data || typeof data !== "object") return false;
  // const coin = data as Record<string, unknown>;
  
  // const hasSymbol = typeof coin.symbol === "string";
  // const hasMarketData = coin.market_data && typeof coin.market_data === "object";
  
  // if (!hasMarketData) return false;
  
  // const marketData = coin.market_data as Record<string, unknown>;
  // const hasCurrentPrice = marketData.current_price && typeof marketData.current_price === "object";
  
  // if (!hasCurrentPrice) return false;
  
  // const currentPrice = marketData.current_price as Record<string, unknown>;
  // const hasUsd = typeof currentPrice.usd === "number";
  // const hasEur = typeof currentPrice.eur === "number";
  // const hasIls = typeof currentPrice.ils === "number";
  
  // return hasSymbol && hasUsd && hasEur && hasIls;
// };

// export interface ApiError {
//   status: number | string;
//   message: string;
// }

// export const createApiError = (status: number | string, message: string): ApiError => ({
//   status,
//   message,
// });
