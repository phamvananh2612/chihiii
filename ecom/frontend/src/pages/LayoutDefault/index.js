import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Outlet } from "react-router";
import { Layout } from "antd";
import MenuCustom from "../../component/MenuCustom";
import "./style.css";
import bgImage from "../../assets/background2.jpg";

const { Content } = Layout;

const LayoutDefault = () => {
  return (
    <Layout>
      <Header />
      <MenuCustom />

      <Content
        className="content"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <Outlet />
      </Content>

      <Footer />
    </Layout>
  );
};

export default LayoutDefault;
