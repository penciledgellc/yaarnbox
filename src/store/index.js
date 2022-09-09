import { configureStore } from "@reduxjs/toolkit";
import {meetReducer} from "./meeting";

export const store = configureStore({
  reducer: {meet:meetReducer},
});

export default store;
