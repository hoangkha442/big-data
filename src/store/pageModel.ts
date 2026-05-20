import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface PageState {
    page: string
}

const initialState: PageState = {
    page: ""
}

const PageSlice = createSlice({
    name: "Page",
    initialState,
    reducers: {
        setPageState: (state: PageState, action: PayloadAction<string>) => {
            state.page = action.payload;
        },
    },
});

export const { setPageState } = PageSlice.actions;
export default PageSlice.reducer;