import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getReclamationInfoSlice = createSlice({
  name: "getReclamation",
  initialState: {
    data: [],
  },
  reducers: {
    getReclamation: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getReclamation } = getReclamationInfoSlice.actions;
export default getReclamationInfoSlice.reducer;
