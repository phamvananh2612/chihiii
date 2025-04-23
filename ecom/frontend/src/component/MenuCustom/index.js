import { Menu } from "antd";
import { Link } from "react-router-dom";
import {
  MenuOutlined,
  BugOutlined,
  SearchOutlined,
  SafetyCertificateOutlined,
  DatabaseOutlined,
  MessageOutlined,
} from "@ant-design/icons";
const MenuCustom = () => {
  const items = [
    {
      label: "Danh mục",
      key: "menu-1",
      icon: <MenuOutlined />,
      children: [
        {
          type: "group",
          children: [
            {
              label: <Link to="/list_user">Danh sách người dùng</Link>,
              key: "list-user",
            },
            {
              label: <Link to="/list_customer">Danh sách khách hàng</Link>,
              key: "list-customer",
            },
            { label: "Danh sách sản phẩm", key: "list-product" },
          ],
        },
      ],
    },
    {
      label: "Quản lý nuôi trồng khai thác",
      key: "menu-2",
      icon: <BugOutlined />,
      children: [
        {
          type: "group",
          label: "Item 1",
          children: [
            { label: "Option 1", key: "setting:1" },
            { label: "Option 2", key: "setting:2" },
          ],
        },
      ],
    },
    {
      label: "Quản lý chứng nhận",
      key: "menu-3",
      icon: <SafetyCertificateOutlined />,
      children: [
        {
          type: "group",
          label: "Item 1",
          children: [
            { label: "Option 1", key: "setting:3" },
            { label: "Option 2", key: "setting:4" },
          ],
        },
      ],
    },
    {
      label: "Báo cáo kho",
      key: "menu-4",
      icon: <DatabaseOutlined />,
      children: [
        {
          type: "group",
          label: "Item 1",
          children: [
            { label: "Option 1", key: "setting:5" },
            { label: "Option 2", key: "setting:6" },
          ],
        },
      ],
    },
    {
      label: "Thống kê",
      key: "menu-5",
      icon: <BugOutlined />,
      children: [
        {
          type: "group",
          label: "Item 2",
          children: [
            { label: "Option 1", key: "setting:7" },
            { label: "Option 2", key: "setting:8" },
          ],
        },
      ],
    },
    {
      label: "Truy xuất",
      key: "menu-6",
      icon: <SearchOutlined />,
      children: [
        {
          type: "group",
          label: "Item 2",
        },
      ],
    },
    {
      label: "Góp ý",
      key: "menu-7",
      icon: <MessageOutlined />,
      children: [
        {
          type: "group",
          label: "Item 2",
        },
      ],
    },
  ];
  return <Menu mode="horizontal" items={items} />;
};
export default MenuCustom;
