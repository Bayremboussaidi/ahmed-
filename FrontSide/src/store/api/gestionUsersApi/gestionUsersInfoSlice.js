import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getGestionUsersInfoSlice = createSlice({
  name: "getGestionUsers",
  initialState: {
    data: [],
  },
  reducers: {
    getGestionUsers: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getGestionUsers } = getGestionUsersInfoSlice.actions;
export default getGestionUsersInfoSlice.reducer;
