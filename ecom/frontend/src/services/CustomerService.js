import { get, post, patch, del } from "../utils/request";

export const getListCustomer = async () => {
  const result = await get("api/customers");
  return result;
};
