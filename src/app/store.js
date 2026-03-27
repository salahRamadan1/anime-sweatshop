import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import catReducer from "../features/categories/catSlice";
import productsReducer from "../features/products/productsSlice";
import wishListReducer from "../features/wishList/wishList.Slice";
import productDetailsReducer from "../features/products/productDetailsSlice";
import cartReducer from "../features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cat: catReducer,
    products: productsReducer,
    wishlist: wishListReducer,
    productDetails: productDetailsReducer,
    cart: cartReducer
  },
});
