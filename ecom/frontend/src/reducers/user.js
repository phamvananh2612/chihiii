const initialState = {
  user: null,
  status: false,
};
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case "Login_success":
      return {
        ...state,
        user: action.user,
        status: action.status,
      };
    default:
      return state;
  }
};
export default userReducer;
