import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface TypeState {
    type: string;
}

const initialState: TypeState = {
    type: '',
};

const TypeSlice = createSlice({
    name: 'Type',
    initialState,
    reducers: {
        setTypeState: (state: TypeState, action: PayloadAction<string>) => {
            state.type = action.payload;
        },
    },
});

export const { setTypeState } = TypeSlice.actions;
export default TypeSlice.reducer;
