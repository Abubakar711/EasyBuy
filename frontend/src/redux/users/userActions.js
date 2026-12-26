import axios from "axios";
import { baseUrl } from "../../helper/helper";
import { LOADING, GET_USERS } from "./userConstants";

export const GetUserAction = () => async (dispatch) => {
  try {
    const token = localStorage.getItem("token");
    dispatch({ type: LOADING });
    const response = await axios.get(`${baseUrl}/api/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    dispatch({ type: GET_USERS, payload: response.data?.data });
  } catch (err) {
    console.error("Error fetching users:", err.response?.data || err.message);
  }
};
