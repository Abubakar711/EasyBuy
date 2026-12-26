import { LOADING, GET_USERS } from "./userConstants";

const initState = {
  loading: false,
  users: [],
};

const userReducer = (state = initState, action) => {
  const { type, payload } = action;

  switch (type) {
    case LOADING:
      state = { ...state, loading: true };
      return state;

    case GET_USERS:
      state = { ...state, loading: false, users: payload };
      return state;

    default:
      return state;
  }
};

export default userReducer;
