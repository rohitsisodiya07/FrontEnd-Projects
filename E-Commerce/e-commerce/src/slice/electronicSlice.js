import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchElectronicData = createAsyncThunk(
  "electronic/fetchElectronicData",

  async () => {
    const [phones, laptops, tablets, accessories, mobileAccessories] =
      await Promise.all([
        axios.get("https://dummyjson.com/products/category/smartphones"),

        axios.get("https://dummyjson.com/products/category/laptops"),

        axios.get("https://dummyjson.com/products/category/tablets"),

        axios.get("https://dummyjson.com/products/category/mobile-accessories"),

        axios.get("https://dummyjson.com/products/category/sunglasses"),
      ]);

    await new Promise((resolve) => setTimeout(resolve, 1800));

    const allProducts = [
      ...phones.data.products,
      ...laptops.data.products,
      ...tablets.data.products,
      ...accessories.data.products,
      ...mobileAccessories.data.products,
    ];

    return allProducts;
  },
);

const electronicSlice = createSlice({
  name: "electronic",

  initialState: {
    data: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchElectronicData.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchElectronicData.fulfilled, (state, action) => {
        state.loading = false;

        state.data = action.payload;
      })

      .addCase(fetchElectronicData.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export default electronicSlice.reducer;
