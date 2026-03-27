import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
//   best seller
export const fetchBestSellers = createAsyncThunk(
    "products/best-sellers",
    async (params = {}, thunkAPI) => {
        try {
            const res = await api.get("/products/best-sellers", { params });
console.log(res);

            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message || "Something went wrong"
            );
        }
    }
);
// products deals
export const fetchDealsProducts = createAsyncThunk(
    "products/fetchDealsProducts",
    async (params = {}, thunkAPI) => {
        try {
            const res = await api.get("/products/deals", { params: { limit: 10 } })
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message || "Something went wrong"
            );
        }
    }
);
export const fetchHome12Products = createAsyncThunk(
    "products/fetchHome12Products",
    async (params = {}, thunkAPI) => {
        try {
            const res = await api.get("/products/home12", { params });
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message || "Something went wrong"
            );
        }
    }
);
//  product secion
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (params = {}, thunkAPI) => {
        try {
            const res = await api.get("/products", { params });
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message || "Something went wrong"
            );
        }
    }
);
export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/products/${id}`);
      // API: { status: 200, data: {...} }
      return res.data.data;
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err.message ||
        "Failed to fetch product";
      return rejectWithValue(msg);
    }
  }
);