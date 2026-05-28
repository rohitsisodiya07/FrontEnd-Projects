import { configureStore } from "@reduxjs/toolkit";

import kidsReducer from "../slice/kidsSlice";
import mensReducer from "../slice/mensSlice";
import womenReducer from "../slice/womenSlice";
import electronicReducer from "../slice/electronicSlice";

import cartReducer from "../slice/cartSlice";

import wishlistReducer from "../slice/wishlistSlice";

export const store = configureStore({
  reducer: {
    kids: kidsReducer,

    mens: mensReducer,

    women: womenReducer,

    electronic: electronicReducer,

    cart: cartReducer,

    wishlist: wishlistReducer,
  },
});
