import { Form, Input, Alert, Button, Col, Row } from "antd";
import { checkUser } from "../../services/UserService";
import { useNavigate } from "react-router-dom";
import "./style.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../actions/user";

const Login = () => {
  const [alert, setAlert] = useState(null);
  const [typeAlert, setTypeAlert] = useState("success");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    const response = await checkUser(e);
    // console.log(e);
    // console.log(response);
    if (response.is_authenticated) {
      dispatch(loginSuccess(response.user, response.is_authenticated));
      setAlert(response.message);
      setTypeAlert("success");
      setTimeout(() => navigate("/"), 1000);
    } else {
      dispatch(loginSuccess(null, response.is_authenticated));
      setAlert(response.message);
      setTypeAlert("warning");
    }
  };
  return (
    <div className="box">
      <div className="wrap">
        <div className="inner-header">
          <h1>Đăng nhập</h1>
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
            name="Đăng nhập"
            method="POST"
            action="/login"
            layout="vertical"
            onFinish={handleSubmit}
            className="form-ant"
          >
            <Row gutter={[10, 10]}>
              <Col span={24} className="col">
                <Form.Item
                  label="Tên người dùng hoặc email"
                  name="username_or_email"
                  rules={[
                    {
                      required: true,
                      message: "Vui lòng nhập tên người dùng hoặc email!",
                    },
                  ]}
                >
                  <Input
                    type="text"
                    placeholder="Nhập tên người dùng hoặc email ..."
                  />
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
                <Form.Item className="button">
                  <Button
                    type="primary"
                    htmlType="submit"
                    className="custom-btn"
                  >
                    Đăng nhập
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

export default Login;
