// import React, { createContext, useContext, useState } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [authToken, setAuthToken] = useState(localStorage.getItem("jwtToken"));

//   const headers = { "content-Type": "application/json" , "Authorization" : authToken }

//   return (
//     <AuthContext.Provider value={{ authToken, headers }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import { useState, useEffect } from "react";

export const useAuth = () => {
  const [authToken, setAuthToken] = useState(localStorage.getItem("jwtToken"));

  // Update token from localStorage whenever it changes
  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    setAuthToken(token);
  }, []);

  // Get token directly from localStorage to ensure it's always current
  const getToken = () => {
    return localStorage.getItem("jwtToken");
  };

  const headers = {
    "Content-Type": "application/json",
    "Authorization": getToken() || authToken
  };

  return { authToken: getToken() || authToken, headers };
};

