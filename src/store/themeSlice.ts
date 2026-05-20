import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
    theme: ThemeMode;
}

const initialState: ThemeState = {
    theme: 'light'
};

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        setThemeState: (state: ThemeState, action: PayloadAction<ThemeMode>) => {
            state.theme = action.payload
        },
    },
});

export const { setThemeState } = themeSlice.actions;

export default themeSlice.reducer;