import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);

    if (role === "Student") {
      navigate("/dashboard");
    } else if (role === "Admin") {
      navigate("/admin");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Login</h2>
        <p>Select your role to continue:</p>

        <button onClick={() => handleLogin("Student")}>
          Login as Student
        </button>

        <button onClick={() => handleLogin("Admin")}>
          Login as Admin
        </button>
      </div>
    </div>
  );
};

export default Login;