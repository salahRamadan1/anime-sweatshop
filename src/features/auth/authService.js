import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";


export const register = createAsyncThunk("auth/register", async (payload, { rejectWithValue }) => {
    try {
        const { data } = await api.post(`/auth/register`, payload);



        return { token: data.token, user: data.user };
    } catch (e) {
        console.log(e);
        return rejectWithValue(e?.response?.data?.message || "register failed");
    }
});
// authThunk.js
export const login = createAsyncThunk("auth/login", async (payload, { rejectWithValue }) => {
    try {
        const { data } = await api.post(`/auth/login`, payload);



        return { token: data.token, user: data.user, };
    } catch (e) {
        console.log(e);
        return rejectWithValue(e?.response?.data?.message || "Login failed");
    }
});



export const googleLogin = createAsyncThunk(
    "auth/googleLogin",
    async ({ credential }, { rejectWithValue }) => {
        try {
            const { data } = await api.post("/auth/google", { credential });
            return { token: data.token, user: data.user };
        } catch (e) {
            return rejectWithValue(e?.response?.data?.message || "Google login failed");
        }
    }
);
