import axios from "axios";
import { GET_PRODUCTS, LOADING } from "./productsConstants";
import { baseUrl } from "../../helper/helper";

export const getProductAction = () => async (dispatch) => {
  try {
    dispatch({ type: LOADING });
    const response = await axios.get(`${baseUrl}/api/products`);
    dispatch({ type: GET_PRODUCTS, payload: response.data?.data });
  } catch (err) {
    console.error(
      "Error fetching products:",
      err.response?.data || err.message
    );
  }
};
