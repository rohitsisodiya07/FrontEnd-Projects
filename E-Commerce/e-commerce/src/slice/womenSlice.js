import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchWomenData = createAsyncThunk(
  "women/fetchWomenData",

  async () => {
    const [
      dresses,
      shoes,
      bags,
      jewellery,
      tops,
      beauty,
      skincare,
      fragrances,
    ] = await Promise.all([
      axios.get("https://dummyjson.com/products/category/womens-dresses"),

      axios.get("https://dummyjson.com/products/category/womens-shoes"),

      axios.get("https://dummyjson.com/products/category/womens-bags"),

      axios.get("https://dummyjson.com/products/category/womens-jewellery"),

      axios.get("https://dummyjson.com/products/category/tops"),

      axios.get("https://dummyjson.com/products/category/beauty"),

      axios.get("https://dummyjson.com/products/category/skin-care"),

      axios.get("https://dummyjson.com/products/category/fragrances"),
    ]);

    await new Promise((resolve) => setTimeout(resolve, 1800));

    const allProducts = [
      ...dresses.data.products,
      ...shoes.data.products,
      ...bags.data.products,
      ...jewellery.data.products,
      ...tops.data.products,
      ...beauty.data.products,
      ...skincare.data.products,
      ...fragrances.data.products,
    ];

    return allProducts;
  },
);

const womenSlice = createSlice({
  name: "women",

  initialState: {
    data: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchWomenData.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchWomenData.fulfilled, (state, action) => {
        state.loading = false;

        state.data = action.payload;
      })

      .addCase(fetchWomenData.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export default womenSlice.reducer;
