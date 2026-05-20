import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface TimeState {
    time: string
}

const initialState: TimeState = {
    time: "15m"
}

const timesSlice = createSlice({
    name: "time",
    initialState,
    reducers: {
        setTimeState: (state: TimeState, action: PayloadAction<string>) => {
            state.time = action.payload;
        },
    },
});

export const { setTimeState } = timesSlice.actions;
export default timesSlice.reducer;