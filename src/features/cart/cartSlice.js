import { createSlice } from "@reduxjs/toolkit";
import { fetchMyCart, addToCart, updateCartQty, removeFromCart, clearCart } from "./cartActions";

const initialState = {
  cart: { items: [], subtotal: 0, total: 0 },
  loading: false,
  error: null,
  lastAction: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCartError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const rejected = (state, action) => {
      state.loading = false;
      state.error = action.payload || "Request failed";
    };
    const fulfilledCart = (state, action, lastAction) => {
      state.loading = false;
      state.cart = action.payload || { items: [], subtotal: 0, total: 0 };
      state.lastAction = lastAction;
    };

    builder
      .addCase(fetchMyCart.pending, pending)
      .addCase(fetchMyCart.rejected, rejected)
      .addCase(fetchMyCart.fulfilled, (s, a) => fulfilledCart(s, a, "fetch"))

      .addCase(addToCart.pending, pending)
      .addCase(addToCart.rejected, rejected)
      .addCase(addToCart.fulfilled, (s, a) => fulfilledCart(s, a, "add"))

      .addCase(updateCartQty.pending, pending)
      .addCase(updateCartQty.rejected, rejected)
      .addCase(updateCartQty.fulfilled, (s, a) => fulfilledCart(s, a, "update"))

      .addCase(removeFromCart.pending, pending)
      .addCase(removeFromCart.rejected, rejected)
      .addCase(removeFromCart.fulfilled, (s, a) => fulfilledCart(s, a, "remove"))

      .addCase(clearCart.pending, pending)
      .addCase(clearCart.rejected, rejected)
      .addCase(clearCart.fulfilled, (s, a) => fulfilledCart(s, a, "clear"));
  },
});

export const { clearCartError } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCart = (s) => s.cart.cart;
export const selectCartCount = (s) => (s.cart.cart.items || []).reduce((sum, it) => sum + (it.qty || 0), 0);
