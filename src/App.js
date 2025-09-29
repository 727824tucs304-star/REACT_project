import React, { useState, createContext, useContext } from "react";
import Login from "./Login";

export const AuthContext = createContext(); 


const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ isLoggedIn: false, name: "" });

  const login = (name) => {
    setUser({ isLoggedIn: true, name });
  };

  const logout = () => {
    setUser({ isLoggedIn: false, name: "" });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{ padding: "20px", background: "#797569ff", color: "#fff" }}>
      <h2>My App</h2>
      {user.isLoggedIn ? (
        <button onClick={logout} style={{ padding: "5px 10px" }}>
          Logout
        </button>
      ) : (
        <span>Please log in</span>
      )}
    </div>
  );
};  


const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      {user.isLoggedIn ? (
        <h2 style={{ color: "green" }}>Welcome {user.name} </h2>
      ) : (
        <h2 style={{ color: "blue" }}>Please log in to continue</h2>
      )}
    </div>
  );
};


function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Login />
      <Dashboard />
    </AuthProvider>
  );
}

export default App;
