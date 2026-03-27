import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit";
import { googleLogin, login, register } from "./authService";

const userFromStorage = localStorage.getItem("user");
const tokenFromStorage = localStorage.getItem("token");

const initialState = {
    user: userFromStorage ? JSON.parse(userFromStorage) : null,
    token: tokenFromStorage || null,
    loading: false,
    error: null,
    errorValidation: null
};



const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.error = null;
            localStorage.removeItem("user");
            localStorage.removeItem("token");
        },
        clearAuthError: (state) => {
            state.error = null;

        },
    },
    extraReducers: (builder) => {
        builder

            .addMatcher(isAnyOf(login.pending, register.pending,googleLogin.pending), (state) => {
                state.loading = true; state.error = null;
            })
            .addMatcher(isAnyOf(login.fulfilled, register.fulfilled,googleLogin.fulfilled), (state, action) => {
                state.loading = false;
                console.log(action);
                state.user = action.payload.user;
                state.token = action.payload.token;

                localStorage.setItem("user", JSON.stringify(action.payload.user));
                localStorage.setItem("token", action.payload.token);
            })
            .addMatcher(isAnyOf(login.rejected, register.rejected, googleLogin.rejected), (state, action) => {
                console.log(action);

                state.loading = false;
                state.error = action.payload || action.error?.message;

            })
    },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
