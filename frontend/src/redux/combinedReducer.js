import { combineReducers } from "redux";
import productReducer from "./products/productReducer";
import userReducer from "./users/userReducer";
import authReducer from "./auth/authReducer";

export const combinedReducers = combineReducers({
  products: productReducer,
  users: userReducer,
  auth: authReducer,
});
