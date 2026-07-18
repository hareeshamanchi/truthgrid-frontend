import { createContext, useState } from "react";
import {
  getToken,
  getUser,
  setToken,
  setUser,
  clearStorage,
} from "../utils/storage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(getToken());
  const [user, setUserState] = useState(getUser());

  const login = (jwt, userData = null) => {
    if (!jwt) {
      console.error("No JWT token received");
      return;
    }

    setToken(jwt);

    if (userData) {
      setUser(userData);
    }

    setTokenState(jwt);
    setUserState(userData);

    console.log("JWT Stored Successfully:", jwt);
  };

  const logout = () => {
    clearStorage();
    setTokenState(null);
    setUserState(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}