import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ITable } from "@pigdata/util/Search";

export interface ITablesState {
  tables: Record<string, ITable>;
}

const initialState: ITablesState = {
  tables: {},
};

const tablesSlice = createSlice({
  name: "tables",
  initialState,
  reducers: {
    updateOrAddTable: (
      state: ITablesState,
      action: PayloadAction<ITable>
    ) => {
      const updatedTable = action.payload;
      state.tables[updatedTable.name] = updatedTable;
    },
  },
});

export const { updateOrAddTable } =
  tablesSlice.actions;

export default tablesSlice.reducer;