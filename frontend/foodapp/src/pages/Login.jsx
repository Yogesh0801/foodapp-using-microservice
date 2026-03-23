import { useState } from "react";
import { loginUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const res = await loginUser(form);

      if (!res.data?.token) {
        alert("User not found. Please register first.");
        navigate("/register");
        return;
      }

      localStorage.setItem("token", res.data.token);
      alert("Login Successful");
      navigate("/");
    } catch (error) {
      if (error?.response?.status === 401 || error?.response?.status === 404) {
        alert("User not found. Please register first.");
        navigate("/register");
        return;
      }
      alert(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <main className="page">
      <div className="form-card auth-card">
        <h1>Login</h1>
        <input
          className="input"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="input"
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="btn btn-primary" onClick={handleLogin}>
          Login
        </button>
      </div>
    </main>
  );
};

export default Login;
