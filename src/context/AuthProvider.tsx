// src/auth/AuthProvider.tsx
import { useState } from "react";
import { AuthContext, type User } from "./AuthContext";
import { jwtDecode } from "jwt-decode";

interface Props {
  children: React.ReactNode;
}

const AuthProvider = ({ children }: Props) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

const [user, setUser] = useState<User | null>(() => {
  const storedToken = localStorage.getItem("token");
  if (!storedToken) return null;

  try {
    return jwtDecode<User>(storedToken);
  } catch {
    return null;
  }
});



  const login = (jwt: string) => {
    setToken(jwt);
    localStorage.setItem("token", jwt);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
