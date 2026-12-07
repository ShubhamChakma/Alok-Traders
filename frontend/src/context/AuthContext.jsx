import {
  createContext,
  useContext,
  useState,
} from "react";

import {
  authService,
} from "../services/authService";

import {
  setAccessToken,
} from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);

  const [loading, setLoading] = useState(false);

  async function login(credentials) {
    setLoading(true);

    try {
      const response = await authService.login(
        credentials
      );

      setAccessToken(response.token);

      setAdmin(response.admin);

      return response.admin;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setAccessToken(null);
    setAdmin(null);
  }

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        login,
        logout,
        isAuthenticated: Boolean(admin),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}