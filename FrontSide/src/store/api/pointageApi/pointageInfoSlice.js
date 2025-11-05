import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getPointageInfoSlice = createSlice({
  name: "getPointage",
  initialState: {
    data: [],
  },
  reducers: {
    getPointage: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getPointage } = getPointageInfoSlice.actions;
export default getPointageInfoSlice.reducer;
