import { combineReducers } from "redux";
import userReducers from "./user";

const allReducers = combineReducers({
  user: userReducers,

  //thêm các reducer ở đây
});
export default allReducers;
