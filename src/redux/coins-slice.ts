import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type Coin from '../models/Coin';

type CoinsState = {
    coins: Coin[];
    filteredCoins: Coin[];
    loading: boolean;
    error: string | null;
};

const initialState: CoinsState = {
    coins: [],
    filteredCoins: [],
    loading: false,
    error: null,
};

const coinsSlice = createSlice({
    name: 'coins',
    initialState,
    reducers: {
        setCoins:(state, action: PayloadAction<Coin[]>) =>{
            state.coins = action.payload;
            state.filteredCoins = action.payload;
        },

        searchCoins:(state, action: PayloadAction<string>) => {
            const term = action.payload.toLowerCase();

            state.filteredCoins = state.coins.filter(c =>
                c.name.toLowerCase().includes(term) ||
                c.symbol.toLowerCase().includes(term)
            );
        },
    },
});

export const { setCoins, searchCoins } = coinsSlice.actions;
export default coinsSlice.reducer;