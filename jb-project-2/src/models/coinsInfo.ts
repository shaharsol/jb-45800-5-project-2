export default interface CoinInfo{
    symbol:string
    market_data: {
    current_price: {
        eur:number,
        usd:number,
        ils:number
    }
}
}