import {
  LOADING,
  GET_TOKEN,
  GET_USER,
  ERROR,
  LOGIN_SUCCESS,
  LOGOUT,
} from "./authConstants";

const initState = {
  loading: false,
  user: localStorage.getItem("user") || {},
  token: localStorage.getItem("token") || null,
  error: null,
};

const authReducer = (state = initState, action) => {
  const { type, payload, token } = action;

  switch (type) {
    case LOADING:
      state = { ...state, loading: true, error: null };
      return state;

    case LOGIN_SUCCESS:
      state = {
        ...state,
        loading: false,
        token: token,
        user: payload,
        error: null,
      };
      return state;

    case GET_TOKEN:
      state = { ...state, loading: false, token: payload, error: null };
      return state;

    case GET_USER:
      state = { ...state, loading: false, user: payload, error: null };
      return state;

    case ERROR:
      state = { ...state, loading: false, error: payload };
      return state;

    case LOGOUT:
      state = { ...state, loading: false, error: null, token: null, user: {} };
      return state;

    default:
      return state;
  }
};

export default authReducer;
