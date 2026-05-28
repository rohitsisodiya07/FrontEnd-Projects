import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchKidsData = createAsyncThunk(
  "kids/fetchKidsData",

  async () => {
    const [
      tops,
      bags,
      shoes,
      sunglasses,
      groceries,
      beauty,
      skincare,
      fragrances,
    ] = await Promise.all([
      axios.get("https://dummyjson.com/products/category/tops"),

      axios.get("https://dummyjson.com/products/category/womens-bags"),

      axios.get("https://dummyjson.com/products/category/womens-shoes"),

      axios.get("https://dummyjson.com/products/category/sunglasses"),

      axios.get("https://dummyjson.com/products/category/groceries"),

      axios.get("https://dummyjson.com/products/category/beauty"),

      axios.get("https://dummyjson.com/products/category/skin-care"),

      axios.get("https://dummyjson.com/products/category/fragrances"),
    ]);

    const allProducts = [
      ...tops.data.products,
      ...bags.data.products,
      ...shoes.data.products,
      ...sunglasses.data.products,
      ...groceries.data.products,
      ...beauty.data.products,
      ...skincare.data.products,
      ...fragrances.data.products,
    ];

    return allProducts;
  },
);

const kidsSlice = createSlice({
  name: "kids",

  initialState: {
    data: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchKidsData.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchKidsData.fulfilled, (state, action) => {
        state.loading = false;

        state.data = action.payload;
      })

      .addCase(fetchKidsData.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export default kidsSlice.reducer;
