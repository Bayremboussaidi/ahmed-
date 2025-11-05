import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getUserInfoSlice = createSlice({
  name: "getUsers",
  initialState: {
    data: [],
  },
  reducers: {
    getUsers: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getUsers } = getUserInfoSlice.actions;
export default getUserInfoSlice.reducer;
