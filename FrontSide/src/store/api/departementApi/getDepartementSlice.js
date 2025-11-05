import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getDepartementSlice = createSlice({
  name: "getDepartement",
  initialState: {
    data: [],
  },
  reducers: {
    getDepartement: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getDepartement } = getDepartementSlice.actions;
export default getDepartementSlice.reducer;
