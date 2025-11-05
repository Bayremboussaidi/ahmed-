import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export const getDocumentInfoSlice = createSlice({
  name: "getDocument",
  initialState: {
    data: [],
  },
  reducers: {
    getDocument: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getDocument } = getDocumentInfoSlice.actions;
export default getDocumentInfoSlice.reducer;
