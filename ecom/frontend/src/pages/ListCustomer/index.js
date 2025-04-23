import { Table, Input } from "antd";
import { useEffect, useState } from "react";
import { getListCustomer } from "../../services/CustomerService";
import { useDispatch } from "react-redux";
import "./style.css";
const { Search } = Input;
const ListCustomer = () => {
  const [customers, setCustomers] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchApi = async () => {
      const data = await getListCustomer();
      setCustomers(data);
    };
    fetchApi();
  }, []);
  useEffect(() => {
    console.log(customers);
  }, [customers]);
  const columns = [
    {
      title: "Tên doanh nghiệp",
      dataIndex: "business_name",
      key: "business_name",
    },
    {
      title: "Người đại diện",
      dataIndex: "representative_name",
      key: "representative_name",
    },
    {
      title: "Số điện thoại",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Tỉnh/Thành phố",
      dataIndex: "city",
      key: "city",
    },
  ];
  const handleSearch = (e) => {
    console.log(e);
  };

  return (
    <>
      <div className="inner-box">
        <div className="header-box">
          <h1 style={{ "margin-left": "30px" }}>Danh sách khách hàng</h1>
        </div>
        <div className="search-filter-box">
          <Search
            placeholder="input search text"
            allowClear
            enterButton="Search"
            size="large"
            onSearch={handleSearch}
          />
        </div>
        <div className="table-box">
          <Table dataSource={customers} columns={columns} />;
        </div>
      </div>
    </>
  );
};
export default ListCustomer;
