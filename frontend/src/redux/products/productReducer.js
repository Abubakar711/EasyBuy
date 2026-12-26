import { GET_PRODUCTS, LOADING } from "./productsConstants";

const initState = {
  products: [],
  loading: false,
};

const productReducer = (state = initState, action) => {
  const { type, payload } = action;

  switch (type) {
    case LOADING:
      state = { ...state, loading: true };
      return state;

    case GET_PRODUCTS:
      state = { ...state, loading: false, products: payload };
      return state;

    default:
      return state;
  }
};

export default productReducer;
