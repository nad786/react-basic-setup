import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { loginApi } from "../api/authApi";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, setUser } = useAuth();
  const navigate = useNavigate();

  const submit = async () => {
    const { data } = await loginApi();
    // pass the token string to the login function which expects a string
    login(data.token);
    setUser({ id: "123", email: form.email, name: "John Doe", role: data.user.role });
    navigate("/");
  };

  return (
    <div>
      <input
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={submit}>Login</button>
    </div>
  );
}
