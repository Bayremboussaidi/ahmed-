import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getDemandeInfoSlice = createSlice({
  name: "getDemande",
  initialState: {
    data: [],
  },
  reducers: {
    getDemande: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getDemande } = getDemandeInfoSlice.actions;
export default getDemandeInfoSlice.reducer;
