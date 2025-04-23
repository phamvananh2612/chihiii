import { Form, Input, Button, Row, Col, Alert, message } from "antd";
import { createUser } from "../../services/UserService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

const Register = () => {
  const [alert, setAlert] = useState(null);
  const [typeAlert, setTypeAlert] = useState("success");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    const response = await createUser({ ...e });

    if (response) {
      console.log(response.message);
      if (response.message === "Thêm mới thành công người dùng") {
        setAlert(response.message);
        setTypeAlert("success");
        setTimeout(() => navigate("/login"), 200);
      } else {
        setAlert(response.message);
        setTypeAlert("warning");
      }
    } else {
      console.log("Đăng kí thất bại");
    }
  };
  return (
    <div className="box">
      <div className="wrap">
        <div className="inner-header">
          <h1>Đăng kí</h1>
        </div>
        {alert && (
          <Alert
            message={alert}
            type={typeAlert}
            showIcon
            style={{ marginBottom: 20 }}
          />
        )}
        <div className="inner-body">
          <Form
            name="Đăng kí"
            method="POST"
            action="/register"
            layout="vertical"
            onFinish={handleSubmit}
            className="form-ant"
          >
            <Row gutter={[10, 10]}>
              <Col span={24} className="col">
                <Form.Item
                  label="Họ tên"
                  name="full_name"
                  rules={[
                    {
                      required: true,
                      message: "Vui lòng nhập đầy đủ họ tên của bạn!",
                    },
                  ]}
                >
                  <Input type="text" placeholder="Nhập họ tên ..." />
                </Form.Item>
              </Col>
              <Col span={24} className="col">
                <Form.Item
                  label="Tên người dùng"
                  name="user_name"
                  rules={[
                    {
                      required: true,
                      message: "Nhập tên người dùng bạn muốn đặt!",
                    },
                  ]}
                >
                  <Input type="text" placeholder="Nhập tên người dùng ..." />
                </Form.Item>
              </Col>
              <Col span={24} className="col">
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[{ required: true, message: "Vui lòng nhập email!" }]}
                >
                  <Input type="email" placeholder="Nhập email ..." />
                </Form.Item>
              </Col>
              <Col span={24} className="col">
                <Form.Item
                  label="Mật khẩu"
                  name="password"
                  rules={[
                    { required: true, message: "Vui lòng nhập mật khẩu!" },
                  ]}
                >
                  <Input.Password placeholder="Nhập mật khẩu ..." />
                </Form.Item>
              </Col>
              <Col span={24} className="col">
                <Form.Item
                  label="Xác nhận mật khẩu"
                  name="confirm_password"
                  rules={[{ required: true, message: "Xác nhận mật khẩu!" }]}
                >
                  <Input.Password placeholder="Xác nhận mật khẩu ..." />
                </Form.Item>
              </Col>
              <Col span={24} className="col">
                <Form.Item className="button">
                  <Button
                    type="primary"
                    htmlType="submit"
                    className="custom-btn"
                  >
                    Đăng kí
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Register;
