import { configureStore } from "@reduxjs/toolkit";
import coinsSlice from './coins-slice'
import favoriteSlice from './favorite-slice'
const store = configureStore({
    reducer:{
        coinsSlice,
        favoriteSlice
        
    }
})

export default store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch