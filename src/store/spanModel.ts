import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface SpanState {
  Span: string;
  service: string;
  type: string;
}

const initialState: SpanState = {
  Span: "",
  service: "",
  type: ""
}

const SpansSlice = createSlice({
  name: "Span",
  initialState,
  reducers: {
    setSpanState: (state: SpanState, action: PayloadAction<{ span: string; service: string, type: string }>) => {
      state.Span = action.payload.span;
      state.service = action.payload.service
      state.type = action.payload.type
    },
  },
});

export const { setSpanState } = SpansSlice.actions;
export default SpansSlice.reducer;