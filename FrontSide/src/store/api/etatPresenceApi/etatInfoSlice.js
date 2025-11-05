import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getEtatInfoSlice = createSlice({
  name: "getEtat",
  initialState: {
    data: [],
  },
  reducers: {
    getEtat: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getEtat } = getEtatInfoSlice.actions;
export default getEtatInfoSlice.reducer;
