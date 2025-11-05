import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getBankInfoSlice = createSlice({
  name: "getBank",
  initialState: {
    data: [],
  },
  reducers: {
    getBank: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getBank } = getBankInfoSlice.actions;
export default getBankInfoSlice.reducer;
