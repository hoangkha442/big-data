import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface Loading {
    [name: string]: boolean
}

interface LoadingState {
    loading: Loading;
}

const initialState: LoadingState = {
    loading: {}
};

const loadingSlice = createSlice({
    name: 'loading',
    initialState,
    reducers: {
        setLoadingTable: (state, action: PayloadAction<{ name: string; isLoading: boolean }>) => {
            const { name, isLoading } = action.payload;
            state.loading[name] = isLoading;
        },
    },
});

export const { setLoadingTable: setLoadingTable } = loadingSlice.actions;

export default loadingSlice.reducer;