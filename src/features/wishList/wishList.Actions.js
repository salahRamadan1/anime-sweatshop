
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
export const fetchMyWishlist = createAsyncThunk(
    "wishlist/fetchMy",
    async ({ page = 1, limit = 50, sort = "newest" } = {}, { rejectWithValue }) => {
        try {
            const { data } = await api.get("/wishlist",{ page, limit, sort });
            console.log(data);
            
            return data; // { items, pagination }
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to load wishlist");
        }
    }
);
export const addToWishlist = createAsyncThunk(
    "wishlist/add",
    async (productId, { rejectWithValue }) => {
        try {
            const { data } = await api.post("/wishlist", { productId });;
            console.log(data);

            return data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Something went wrong"
            );
        }
    }
);
export const removeFromWishlist = createAsyncThunk(
    "wishlist/remove",
    async (productId, { rejectWithValue }) => {
        try {
            const { data } = await api.delete(`/wishlist/${productId}`)
            return { ...data, productId };
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Remove failed");
        }
    }
);