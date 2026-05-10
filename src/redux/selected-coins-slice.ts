import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import Db from '../services/Db';

type SelectedCoinsState = {
    selected: string[];
    showDialog: boolean;
    pendingCoinId: string | null;
};

const resetDialog = (state: SelectedCoinsState) => {
    state.showDialog = false;
    state.pendingCoinId = null;
};

const initialState: SelectedCoinsState = {
    selected: Db.getSelectedCoins() || [],
    showDialog: false,
    pendingCoinId: null,
};

const selectedCoinsSlice = createSlice({
    name: 'selectedCoins',
    initialState,
    reducers: {
        toggleCoin: (state, action: PayloadAction<string>) => {
            const selectedId = action.payload;
            // Next line because Redux doesn't knowמ about coin switch status
            const exists = state.selected.some(id => id === selectedId);

            // Unselect 
            if (exists) {
                state.selected = state.selected.filter(id => id !== selectedId);
                Db.removeSelectedCoin(selectedId);
                return;
            }

            // Select & Handle limit
            if (state.selected.length < import.meta.env.VITE_MAX_COINS) {
                state.selected.push(selectedId);
                Db.addSelectedCoin(selectedId);
            } else {
                state.showDialog = true;
                state.pendingCoinId = selectedId;
            }
        },

        confirmReplace: (state, action: PayloadAction<{ id: string }>) => {
            const removeId = action.payload.id;
            const pendingId = state.pendingCoinId;

            if (state.pendingCoinId) {
                state.selected = state.selected.filter(id => id !== removeId);
                Db.removeSelectedCoin(removeId);

                state.selected.push(pendingId!);
                Db.addSelectedCoin(pendingId!);
            }

            resetDialog(state);
        },

        closeDialog: (state) => {
            resetDialog(state);
        },
    },
});

export const {
    toggleCoin,
    confirmReplace,
    closeDialog,
} = selectedCoinsSlice.actions;

export default selectedCoinsSlice.reducer;