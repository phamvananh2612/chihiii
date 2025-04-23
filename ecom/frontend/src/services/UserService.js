import { get, post, patch, del } from "../utils/request";

// tạo mới 1 người dùng: Cho form đăng kí
export const createUser = async (options) => {
  const result = await post("api/users", options);
  return result;
};

//đẩy 1 thông tin 1 người dùng sang be để kiểm tra: Cho form đăng nhập
export const checkUser = async (options) => {
  const result = await post("api/users/login", options);
  return result;
};

// lấy ra thông tin người dùng đó khi đăng nhập thành công
export const getCurrentUser = async () => {
  const result = await get("api/users/me");
  return result;
};
