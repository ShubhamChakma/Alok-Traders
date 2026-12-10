import { createContext, useContext, useState } from "react";
import { authService } from "../services/authService";
import { setAccessToken } from "../services/api";
import { DEMO_CUSTOMER, DEMO_PROPRIETOR } from "../data/demoData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [isDemoAdmin, setIsDemoAdmin] = useState(false);
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = sessionStorage.getItem("at_demo_customer");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  async function login(credentials) {
    setLoading(true);
    try {
      const response = await authService.login(credentials);
      setAccessToken(response.token);
      setAdmin(response.admin);
      setIsDemoAdmin(false);
      return response.admin;
    } finally {
      setLoading(false);
    }
  }

  function enterAdminDemoMode() {
    setIsDemoAdmin(true);
    setAdmin({
      name: DEMO_PROPRIETOR.name,
      email: DEMO_PROPRIETOR.email,
      role: DEMO_PROPRIETOR.role,
      isDemo: true,
    });
  }

  function logout() {
    setAccessToken(null);
    setAdmin(null);
    setIsDemoAdmin(false);
  }

  function customerLoginDemo(email) {
    const profile = {
      ...DEMO_CUSTOMER,
      email: email || DEMO_CUSTOMER.email,
      isDemo: true,
    };
    setCustomer(profile);
    try {
      sessionStorage.setItem("at_demo_customer", JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
    return profile;
  }

  function customerRegisterDemo(formData) {
    const profile = {
      id: "cust-demo-" + Date.now(),
      fullName: formData.fullName,
      companyName: formData.companyName,
      email: formData.email,
      phone: formData.phone,
      gstin: formData.gstin || "",
      address: formData.address || "",
      isDemo: true,
    };
    setCustomer(profile);
    try {
      sessionStorage.setItem("at_demo_customer", JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
    return profile;
  }

  function customerLogout() {
    setCustomer(null);
    try {
      sessionStorage.removeItem("at_demo_customer");
    } catch {
      // ignore
    }
  }

  return (
    <AuthContext.Provider
      value={{
        admin,
        isDemoAdmin,
        loading,
        login,
        enterAdminDemoMode,
        logout,
        isAuthenticated: Boolean(admin),
        customer,
        isCustomerAuthenticated: Boolean(customer),
        customerLoginDemo,
        customerRegisterDemo,
        customerLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
