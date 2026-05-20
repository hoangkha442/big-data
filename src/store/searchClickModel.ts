import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface SearchClickState {
    searchClick: boolean
}

const initialState: SearchClickState = {
    searchClick: false
}

const SearchClickSlice = createSlice({
    name: "SearchClick",
    initialState,
    reducers: {
        setSearchClickState: (state: SearchClickState, action: PayloadAction<boolean>) => {
            state.searchClick = action.payload;
        },
    },
});

export const { setSearchClickState } = SearchClickSlice.actions;
export default SearchClickSlice.reducer;