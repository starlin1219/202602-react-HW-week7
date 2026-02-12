import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import productReducer from "./slices/productSlice";
import messageReducer from "./slices/messageSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    product: productReducer,
    message: messageReducer,
  },
});

export default store;
