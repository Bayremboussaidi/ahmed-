import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getContratInfoSlice = createSlice({
  name: "getContrat",
  initialState: {
    data: [],
  },
  reducers: {
    getContrat: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getContrat } = getContratInfoSlice.actions;
export default getContratInfoSlice.reducer;
