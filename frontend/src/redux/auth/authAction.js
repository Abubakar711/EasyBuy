import axios from "axios";
import { baseUrl } from "../../helper/helper";
import {
  LOADING,
  GET_TOKEN,
  GET_USER,
  ERROR,
  LOGIN_SUCCESS,
  LOGOUT,
} from "./authConstants";

export const loginAction = (values, callback) => async (dispatch) => {
  try {
    dispatch({ type: LOADING });
    const response = await axios.post(`${baseUrl}/api/auth/login`, values);

    const token = response?.data?.data?.token;
    const user = response?.data?.data?.user;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    dispatch({ type: GET_TOKEN, payload: token });
    dispatch({ type: GET_USER, payload: user });

    dispatch({ type: LOGIN_SUCCESS, payload: user, token: token });

    callback();
  } catch (err) {
    dispatch({
      type: ERROR,
      payload: err.response?.data?.message || err.message,
    });
    console.error("Error fetching users:", err.response?.data || err.message);
  }
};

export const logoutAction = (callback) => async (dispatch) => {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    dispatch({ type: LOGOUT });

    callback();
  } catch (err) {
    dispatch({ type: ERROR, payload: err.response?.data || err.message });
    console.error("Error Logout:", err.response?.data || err.message);
  }
};
