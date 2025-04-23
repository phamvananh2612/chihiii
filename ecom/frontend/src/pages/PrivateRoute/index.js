// components/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = () => {
  const isLogin = useSelector((state) => state.user.status);
  return isLogin ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
