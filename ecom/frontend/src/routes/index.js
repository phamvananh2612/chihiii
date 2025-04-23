import { ListConsumer } from "antd/es/list/context";
import Home from "../pages/Home";
import LayoutDefault from "../pages/LayoutDefault";
import ListUser from "../pages/ListUser";
import Login from "../pages/Login";
import PrivateRoute from "../pages/PrivateRoute";
import Register from "../pages/Register";
import ListCustomer from "../pages/ListCustomer";

export const routes = [
  {
    element: <LayoutDefault />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            path: "/list_user",
            element: <ListUser />,
          },
          {
            path: "/list_customer",
            element: <ListCustomer />,
          },
        ],
      },
    ],
  },
];
