// app/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/AuthSlice.js";

const Store = configureStore({
  reducer: { auth: authReducer },
});

export default Store;
