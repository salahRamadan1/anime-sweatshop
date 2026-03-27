import { createSlice } from "@reduxjs/toolkit";
import { fetchBestSellers, fetchDealsProducts, fetchHome12Products, fetchProducts } from "./productsActions";

const initialState = {
    home12: [],
    home12Loading: false,
    home12Error: null,
    // home
    bestSellers: [],
    products: [],
    loading: false,
    error: null,

    // deals
    deals: [],
    dealsLoading: false,
    dealsError: null,

    // list (all)
    list: [],
    listLoading: false,
    listError: null,

    // pagination/meta (لـ list)
    page: 1,
    limit: 12,

    // results = items count in current page (زي ما الباك بيرجع)
    results: 0,

    // ✅ total = إجمالي النتائج بعد الفلترة/البحث (لازم الباك يبعتة)
    total: 0,
};

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        clearProductsErrors(state) {
            state.error = null;
            state.dealsError = null;
            state.listError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // BestSellers
            .addCase(fetchBestSellers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchBestSellers.fulfilled, (state, action) => {
                state.loading = false;
                console.log(action);

                // حسب الـresponse بتاعك
                state.bestSellers = action.payload.data || [];

            })
            .addCase(fetchBestSellers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Failed to load products";
            })
            // DEALS
            .addCase(fetchDealsProducts.pending, (state) => {
                state.dealsLoading = true;
                state.dealsError = null;
            })
            .addCase(fetchDealsProducts.fulfilled, (state, action) => {
                state.dealsLoading = false;
                state.deals = action.payload.data || [];
            })
            .addCase(fetchDealsProducts.rejected, (state, action) => {
                state.dealsLoading = false;
                state.dealsError = action.payload || "Failed to load deals";
            })
            // Home12Products
            .addCase(fetchHome12Products.pending, (state) => {
                state.home12Loading = true;
                state.home12Error = null;
            })
            .addCase(fetchHome12Products.fulfilled, (state, action) => {
                state.home12Loading = false;
                state.home12 = action.payload.data || [];
            })
            .addCase(fetchHome12Products.rejected, (state, action) => {
                state.home12Loading = false;
                state.home12Error = action.payload || "Failed to load home products";
            })




        // // LIST (ALL)
        .addCase(fetchProducts.pending, (state) => {
            state.listLoading = true;
            state.listError = null;
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.listLoading = false;

            state.list = action.payload.data || [];
            state.page = action.payload.page || 1;
            state.limit = action.payload.limit || 12;

            // عدد عناصر الصفحة الحالية
            state.results = action.payload.results ?? state.list.length;

            // ✅ إجمالي النتائج (لازم يبقى موجود من الباك)
            state.total = action.payload.total ?? 0;
        })
        .addCase(fetchProducts.rejected, (state, action) => {
            state.listLoading = false;
            state.listError = action.payload || "Failed to load products";
        });
    },
});

export const { clearProductsErrors } = productsSlice.actions;
export default productsSlice.reducer;
