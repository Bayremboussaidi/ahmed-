import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getPlanificationSlice = createSlice({
  name: "getPlanification",
  initialState: {
    data: [],
  },
  reducers: {
    getPlanification: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getPlanification } = getPlanificationSlice.actions;
export default getPlanificationSlice.reducer;
