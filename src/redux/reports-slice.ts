import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ReportsState = {
    prices: Record<string, number[]>;
};

const initialState: ReportsState = {
    prices: {},
};

const reportsSlice = createSlice({
    name: 'reports',
    initialState,
    reducers: {
        addPrices: (state, action: PayloadAction<Record<string, number>>) => {
            const data = action.payload;

            Object.entries(data).forEach(([symbol, value]) => {
                if (!state.prices[symbol]) {
                    state.prices[symbol] = [];
                }

                state.prices[symbol].push(value);

                if (state.prices[symbol].length > import.meta.env.VITE_REPORT_MAX_POINTS) {
                    state.prices[symbol].shift();
                }
            });
        },

        clearPrices: (state) => {
            state.prices = {};
        },
    },
});

export const { addPrices, clearPrices } = reportsSlice.actions;
export default reportsSlice.reducer;