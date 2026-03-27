// src/features/categories/categoriesSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { fetchCategories } from "./catAction";

const initialState = {
    items: [],
    loading: false,
    error: null,
};

const categoriesSlice = createSlice({
    name: "categories",
    initialState,
    reducers: {
        clearCategoriesError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
   

                // لو API بيرجع { data: [...] } أو [...] خلّيه مرن
                const payload = action.payload;
                state.items = Array.isArray(payload) ? payload : payload?.items || [];
            })
            .addCase(fetchCategories.rejected, (state, action) => {

                
                state.loading = false;
   
                
                state.error = action.payload || "Failed to fetch categories";
            });
    },
});

export const { clearCategoriesError } = categoriesSlice.actions;
export default categoriesSlice.reducer;
