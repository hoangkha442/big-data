import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface RefreshState {
    refreshSwap: boolean
}

const initialState: RefreshState = {
    refreshSwap: true
}

const refreshState = createSlice({
    name: "refresh",
    initialState,
    reducers: {
        setRefreshState: (state: RefreshState, action: PayloadAction<boolean>) => {
            state.refreshSwap = action.payload;
        },
    },
});

export const { setRefreshState } = refreshState.actions;
export default refreshState.reducer;