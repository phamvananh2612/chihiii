export const loginSuccess = (user, status) => {
  return {
    type: "Login_success",
    user: user,
    status: status,
  };
};
