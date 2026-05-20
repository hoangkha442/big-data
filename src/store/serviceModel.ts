import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface ServiceState {
    service: string,
    type: string
}

const initialState: ServiceState = {
    service:"",
    type: ""
}

const ServicesSlice = createSlice({
    name: "Service",
    initialState,
    reducers: {
      setServiceState: (state: ServiceState, action: PayloadAction<{service: string, type: string}>) => {
        state.service = action.payload.service;
        state.type = action.payload.type;
      },
    },
  });

export const {setServiceState} = ServicesSlice.actions;
export default ServicesSlice.reducer;