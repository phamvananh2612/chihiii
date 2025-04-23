import "./style.css";
import { NavLink, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loginSuccess } from "../../actions/user";

const Header = () => {
  const user = useSelector((state) => state.user.user);
  const status = useSelector((state) => state.user.status);
  console.log(status);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await fetch("/api/users/logout", {
      method: "POST",
      credentials: "include",
    });
    dispatch(loginSuccess(null, false)); // Đặt lại user trong Redux store
    navigate("/login");
  };

  return (
    <div className="header">
      <Link to="/">
        <div className="logo">
          <img className="img-logo" src="/logo.jpg" alt="logo" />
          <span className="title-logo">
            Hệ thống truy xuất nguồn gốc dược liệu
          </span>
        </div>
      </Link>

      <div className="menu">
        <ul type="none">
          {user ? (
            <>
              <li>
                <span>Xin chào {user.full_name}</span>
              </li>
              <li>
                <span style={{ cursor: "pointer" }} onClick={handleLogout}>
                  Đăng xuất
                </span>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login">Đăng nhập</NavLink>
              </li>
              <li>
                <NavLink to="/register">Đăng kí</NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Header;
