import { createAsyncThunk } from "@reduxjs/toolkit";
import { cartApi } from "./cartApi";

const errMsg = (err) =>
  err?.response?.data?.message ||
  err?.response?.data?.error ||
  err?.message ||
  "Request failed";

export const fetchMyCart = createAsyncThunk("cart/fetchMyCart", async (_, thunkAPI) => {
  try {
    const { data } = await cartApi.getMyCart();
    return data.cart;
  } catch (e) {
    return thunkAPI.rejectWithValue(errMsg(e));
  }
});

export const addToCart = createAsyncThunk("cart/addToCart", async (payload, thunkAPI) => {
  // payload: { productId, qty, color, size }
  try {
    const { data } = await cartApi.addItem(payload);
    return data.cart;
  } catch (e) {
    return thunkAPI.rejectWithValue(errMsg(e));
  }
});

export const updateCartQty = createAsyncThunk("cart/updateQty", async ({ itemId, qty }, thunkAPI) => {
  try {
    const { data } = await cartApi.updateQty(itemId, qty);
    return data.cart;
  } catch (e) {
    return thunkAPI.rejectWithValue(errMsg(e));
  }
});

export const removeFromCart = createAsyncThunk("cart/removeItem", async (itemId, thunkAPI) => {
  try {
    const { data } = await cartApi.removeItem(itemId);
    return data.cart;
  } catch (e) {
    return thunkAPI.rejectWithValue(errMsg(e));
  }
});

export const clearCart = createAsyncThunk("cart/clear", async (_, thunkAPI) => {
  try {
    const { data } = await cartApi.clear();
    return data.cart;
  } catch (e) {
    return thunkAPI.rejectWithValue(errMsg(e));
  }
});
