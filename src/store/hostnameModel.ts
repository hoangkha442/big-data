import { HostName } from "@pigdata/components/Chart/lib/profile";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: HostName = {
    name: "",
    type: null
}

const hostnameSlice = createSlice({
    name: "hostname",
    initialState,
    reducers: {
        setHostnameState: (state: HostName, action: PayloadAction<HostName>) => {
            state.name = action.payload.name;
            state.type = action.payload.type
        },
    },
});

export const { setHostnameState } = hostnameSlice.actions;
export default hostnameSlice.reducer;