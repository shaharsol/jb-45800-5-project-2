import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import { loadFavorites, saveFavorite } from "../utils/localStoargeManage"
import type Coin from "../models/coin"



interface initialStateProps{
    favorites:Coin[],
    coinToSwap:Coin | null
}

const initialState:initialStateProps = {
    favorites:loadFavorites(),
    coinToSwap:null

}


const favoritesSlice = createSlice({
    name:'favorites',
    initialState,
    reducers:{
        populate(state,action:PayloadAction<Coin>){
             state.favorites.push(action.payload)
        },
        toggleFavorite(state,action:PayloadAction<Coin>){
             const coin = action.payload
             const index = state.favorites.findIndex((c) => c.id === coin.id)
             if(index !== -1){
                state.favorites.splice(index,1)
             }else{
                if(state.favorites.length < 5){
                    state.favorites.push(coin)
                }else{
                    state.coinToSwap = coin
                }
             }
             saveFavorite(state.favorites)

        },
        cancelSwap(state){
            state.coinToSwap = null
        },
        replaceCoins(state,action:PayloadAction<Coin>){
            const oldCoin = action.payload
            const newCoin = state.coinToSwap
            if(newCoin){
                state.favorites = state.favorites.filter((c) => c.id !== oldCoin.id)
                state.favorites.push(newCoin)
                state.coinToSwap = null
                saveFavorite(state.favorites)
            }
            
        }
    }


})
export const  {cancelSwap,populate,replaceCoins,toggleFavorite} = favoritesSlice.actions
export default favoritesSlice.reducer