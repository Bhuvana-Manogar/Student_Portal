import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { role, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>

      {/* Show Login only if not logged in */}
      {!role && <NavLink to="/login">Login</NavLink>}

      {/* Show role + Logout if logged in */}
      {role && (
        <>
          <span style={{ color: "white", marginLeft: "20px" }}>
            {role}
          </span>
          <button
            onClick={handleLogout}
            style={{ marginLeft: "10px" }}
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;