// wishlistSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { addToWishlist, fetchMyWishlist, removeFromWishlist } from "./wishList.Actions";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        ids: [],
        count: 0,
        loadingById: {},   // { [productId]: requestId }
        loadingList: false,
        error: null,
        ids: [],
        count: 0,
        items: [],
        pagination: { page: 1, limit: 12, totalItems: 0, totalPages: 1 },


    },
    reducers: {},
    extraReducers: (builder) => {
        // fetch wishlist (اختياري)
        builder
            .addCase(fetchMyWishlist.pending, (state) => {
                state.loadingList = true;
                state.error = null;
            })
            .addCase(fetchMyWishlist.fulfilled, (state, action) => {
                state.loadingList = false;

                const items = action.payload?.items || [];
                state.items = items;
                state.pagination = action.payload?.pagination || state.pagination;

                // ids للـ icons
                state.ids = items
                    .map((x) => String(x?._id || x?.productId || x?.product?._id))
                    .filter(Boolean);

                state.count = action.payload?.pagination?.totalItems ?? state.ids.length;
            })
            .addCase(fetchMyWishlist.rejected, (state, action) => {
                console.log(action);

                state.loadingList = false;
                state.error = action.payload;
            });

        // ✅ add to wishlist
        builder
            .addCase(addToWishlist.pending, (state, action) => {
                state.error = null;
                const pid = String(action.meta.arg);
                // نخزن requestId عشان لو حصل multiple clicks ما يعلقش
                state.loadingById[pid] = action.meta.requestId;
            })
            .addCase(addToWishlist.fulfilled, (state, action) => {
                const pid = String(action.meta.arg);

                if (state.loadingById[pid] === action.meta.requestId) {
                    delete state.loadingById[pid];
                }

                const { message, wishlistCount, productId } = action.payload || {};
                state.count = wishlistCount ?? state.count;

                // ✅ لو اتضاف أو كان موجود أصلاً: خليه يظهر كـ in wishlist
                if (message === "added" || message === "already_in_wishlist") {
                    const realId = String(productId ?? pid);
                    if (!state.ids.includes(realId)) state.ids.unshift(realId);
                }
            })

            .addCase(addToWishlist.rejected, (state, action) => {
                const pid = String(action.meta.arg);

                if (state.loadingById[pid] === action.meta.requestId) {
                    delete state.loadingById[pid];
                }

                state.error = action.payload;
            })
            .addCase(removeFromWishlist.pending, (state, action) => {
                state.error = null;
                const pid = String(action.meta.arg);
                state.loadingById[pid] = action.meta.requestId;
            })
            .addCase(removeFromWishlist.fulfilled, (state, action) => {
                const pid = String(action.meta.arg);

                // شيل اللودينج
                if (state.loadingById[pid] === action.meta.requestId) {
                    delete state.loadingById[pid];
                }

                const { message, wishlistCount, productId } = action.payload || {};
                const realId = String(productId ?? pid);

                if (message === "removed") {
                    // ✅ 1) شيل من ids (للايقونات)
                    state.ids = state.ids.filter((x) => x !== realId);

                    // ✅ 2) شيل من items (عشان صفحة الـ wishlist تتحدث فورًا)
                    state.items = (state.items || []).filter((x) => {
                        const id = String(x?._id || x?.productId || x?.product?._id);
                        return id !== realId;
                    });

                    // ✅ 3) حدّث العداد
                    state.count = wishlistCount ?? state.count;

                    // ✅ 4) حدّث pagination لو بتستخدمها في الصفحة
                    if (state.pagination) {
                        state.pagination.totalItems =
                            wishlistCount ?? Math.max((state.pagination.totalItems || 1) - 1, 0);

                        // totalPages لو عندك limit
                        const limit = state.pagination.limit || 12;
                        state.pagination.totalPages = Math.max(Math.ceil(state.pagination.totalItems / limit), 1);

                        // لو الصفحة الحالية بقت فاضية بعد الحذف، ارجع صفحة لورا
                        if (state.pagination.page > state.pagination.totalPages) {
                            state.pagination.page = state.pagination.totalPages;
                        }
                    }
                }
            })

            .addCase(removeFromWishlist.rejected, (state, action) => {
                const pid = String(action.meta.arg);
                if (state.loadingById[pid] === action.meta.requestId) delete state.loadingById[pid];
                state.error = action.payload;
            });
    },
});

export default wishlistSlice.reducer;
