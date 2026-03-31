import { createSlice } from "@reduxjs/toolkit";

const searchResultSlice = createSlice({
  name: "Result",
  initialState: {
    loading: false,
    error: null,
    data: [],
  },
  reducers: {
    setResults: (state, action) => {
      state.data = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const searchResultActions = searchResultSlice.actions;

export default searchResultSlice;
