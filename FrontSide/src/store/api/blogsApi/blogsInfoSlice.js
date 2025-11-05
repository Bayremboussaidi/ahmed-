import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getBlogsInfoSlice = createSlice({
  name: "getBlogs",
  initialState: {
    data: [],
  },
  reducers: {
    getBlogs: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getBlogs } = getBlogsInfoSlice.actions;
export default getBlogsInfoSlice.reducer;
