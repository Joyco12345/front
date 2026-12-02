import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { request } from "../api/shop";

export const loadCatalog = createAsyncThunk("catalog/load", async () => {
  const [categories, products] = await Promise.all([
    request("/categories/all"),
    request("/products/all"),
  ]);
  return { categories, products };
}, {
  condition: (_, { getState }) => getState().catalog.status !== "loading",
});

const catalogSlice = createSlice({
  name: "catalog",
  initialState: { categories: [], products: [], status: "idle" },
  extraReducers: (builder) => {
    builder
      .addCase(loadCatalog.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadCatalog.fulfilled, (state, action) => {
        state.status = "ready";
        state.categories = action.payload.categories;
        state.products = action.payload.products;
      })
      .addCase(loadCatalog.rejected, (state) => {
        state.status = "error";
      });
  },
});

export default catalogSlice.reducer;
