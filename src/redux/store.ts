import { configureStore } from '@reduxjs/toolkit';
import coinsSlice from './coins-slice';
import selectedCoinsSlice from './selected-coins-slice';
import reportsSlice from './reports-slice';

const store = configureStore({
    reducer: {
        coins: coinsSlice,
        selectedCoins: selectedCoinsSlice,
        reports: reportsSlice,
    },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

