import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    user: null,
    loading: false,  // ✅ CHANGED FROM true TO false
  },
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.loading = false;  // ✅ ADD THIS LINE - Stop loading after login
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.loading = false;  // ✅ ADD THIS LINE - Stop loading after logout
      localStorage.removeItem("token");
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { login, logout, setLoading } = authSlice.actions;
export default authSlice.reducer;
