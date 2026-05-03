import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type Coin from '../models/Coin';
import type CoinDetails from '../models/CoinDetails';

type CoinsState = {
    coins: Coin[];
    filteredCoins: Coin[];
    loading: boolean;
    error: string | null;
    detailsCache: {
        [id: string]: CoinCache;
    };
};

type CoinCache = {
    data: CoinDetails;
    timestamp: number;
};


const initialState: CoinsState = {
    coins: [],
    filteredCoins: [],
    loading: false,
    error: null,
    detailsCache: {},
};

const coinsSlice = createSlice({
    name: 'coins',
    initialState,
    reducers: {
        setCoins: (state, action: PayloadAction<Coin[]>) => {
            state.coins = action.payload;
            state.filteredCoins = action.payload;
        },

        searchCoins: (state, action: PayloadAction<string>) => {
            const term = action.payload.toLowerCase();

            state.filteredCoins = state.coins.filter(c =>
                c.name.toLowerCase().includes(term) ||
                c.symbol.toLowerCase().includes(term)
            );
        },

        setCoinDetails: (state, action: PayloadAction<{ id: string; data: CoinDetails }>) => {
            const { id, data } = action.payload;

            state.detailsCache[id] = {
                data,
                timestamp: Date.now(),
            };
        },
    },
});

export const { setCoins, searchCoins, setCoinDetails } = coinsSlice.actions;
export default coinsSlice.reducer;