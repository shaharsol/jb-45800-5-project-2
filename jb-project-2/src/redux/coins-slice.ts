import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type Coin from "../models/coin";

interface initialStateProps{
    coins:Coin[];
}

const initialState:initialStateProps = {
        coins:[]
}
const coinsSlice = createSlice({
    name:"coins",
    initialState,
    reducers:{
        populate:(state,action:PayloadAction<Coin[]>)=>{
            state.coins = action.payload
        }
    }
})
export const {populate} = coinsSlice.actions
export default coinsSlice.reducer