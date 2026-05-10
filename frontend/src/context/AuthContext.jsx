import React, { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const adminId = localStorage.getItem("adminId");
    const doctorId = localStorage.getItem("doctorId");
    const anonymousId = localStorage.getItem("anonymousId");
    if (adminId) return { role: "admin", id: adminId, name: localStorage.getItem("adminName") };
    if (doctorId) return { role: "doctor", id: doctorId, name: localStorage.getItem("doctorName") };
    if (anonymousId) return { role: "patient", id: anonymousId, name: "Anonymous" };
    return null;
  });

  const loginAdmin = useCallback((adminId, adminName) => {
    localStorage.setItem("adminId", adminId);
    localStorage.setItem("adminName", adminName);
    setAuth({ role: "admin", id: adminId, name: adminName });
  }, []);

  const loginDoctor = useCallback((doctorId, doctorName) => {
    localStorage.setItem("doctorId", doctorId);
    localStorage.setItem("doctorName", doctorName);
    setAuth({ role: "doctor", id: doctorId, name: doctorName });
  }, []);

  const loginPatient = useCallback((userId, anonymousId) => {
    localStorage.setItem("userId", userId);
    localStorage.setItem("anonymousId", anonymousId);
    setAuth({ role: "patient", id: anonymousId, name: "Anonymous" });
  }, []);

  const logout = useCallback(() => {
    ["adminId", "adminName", "doctorId", "doctorName", "userId", "anonymousId"].forEach(
      (k) => localStorage.removeItem(k)
    );
    setAuth(null);
  }, []);

  return (
    <AuthContext.Provider value={{ auth, loginAdmin, loginDoctor, loginPatient, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
