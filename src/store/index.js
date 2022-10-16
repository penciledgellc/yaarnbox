import { configureStore } from "@reduxjs/toolkit";
import { billingReducer } from "./billing";
import {meetReducer} from "./meeting";

export const store = configureStore({
  reducer: {meet:meetReducer,billing:billingReducer},
});

export default store;
