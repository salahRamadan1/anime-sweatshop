import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchCategories = createAsyncThunk(
    "categories/fetch",
    async (params = {}, { rejectWithValue }) => {
        try {
            const res = await api.get("/categories", { params });
            return res.data;  
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to fetch categories"
            );
        }
    }
);
