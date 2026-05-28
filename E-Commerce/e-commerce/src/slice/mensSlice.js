import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchMensData = createAsyncThunk(
  "mens/fetchMensData",

  async () => {
    const [shirts, shoes, watches] = await Promise.all([
      axios.get("https://dummyjson.com/products/category/mens-shirts"),

      axios.get("https://dummyjson.com/products/category/mens-shoes"),

      axios.get("https://dummyjson.com/products/category/mens-watches"),
    ]);

    await new Promise((resolve) => setTimeout(resolve, 1800));

    const allProducts = [
      ...shirts.data.products,
      ...shoes.data.products,
      ...watches.data.products,
    ];

    return allProducts;
  },
);

const mensSlice = createSlice({
  name: "mens",

  initialState: {
    data: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchMensData.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchMensData.fulfilled, (state, action) => {
        state.loading = false;

        state.data = action.payload;
      })

      .addCase(fetchMensData.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export default mensSlice.reducer;
