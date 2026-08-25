import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("campusCartUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email) => {
    const loggedInUser = {
      email,
      name: email.split("@")[0],
    };

    localStorage.setItem(
      "campusCartUser",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);
  };

  const logout = () => {
    localStorage.removeItem("campusCartUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}