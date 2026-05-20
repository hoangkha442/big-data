import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface ServiceLinkState {
    serviceLink: string
}

const initialState: ServiceLinkState = {
    serviceLink:""
}

const ServicesLinkSlice = createSlice({
    name: "ServiceLink",
    initialState,
    reducers: {
      setServiceLinkState: (state: ServiceLinkState, action: PayloadAction<string>) => {
        state.serviceLink = action.payload;
      },
    },
  });

export const {setServiceLinkState} = ServicesLinkSlice.actions;
export default ServicesLinkSlice.reducer;