import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export type LanguageSelection = "EN" | "VI"
export const languageOptions: LanguageSelection[] = [
  "EN","VI"
];

export interface LanguageState {
    selectedLanguage: LanguageSelection
}

const initialState: LanguageState = {
    selectedLanguage: 'EN'
}

const languageSlice = createSlice({
    name: 'language',
    initialState,
    reducers: {
        setSelectedLanguage: (state: LanguageState, action: PayloadAction<LanguageSelection>) => {
            state.selectedLanguage = action.payload
        }
    }
})
export const { setSelectedLanguage } = languageSlice.actions;
export default languageSlice.reducer;