import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface IpState {
    ip: string
}

const initialState: IpState = {
    ip:""
}

const ipsSlice = createSlice({
    name: "ip",
    initialState,
    reducers: {
      setIpState: (state: IpState, action: PayloadAction<string>) => {
        state.ip = action.payload;
      },
    },
  });

export const {setIpState} = ipsSlice.actions;
export default ipsSlice.reducer;