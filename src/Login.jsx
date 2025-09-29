import React, { useContext, useState } from "react";
import { AuthContext } from "./App"; 

function Login() {
  const { user, login } = useContext(AuthContext);
  const [name, setName] = useState("");

  if (user.isLoggedIn) return null; 

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button
        onClick={() => login(name || "User")}
        style={{ padding: "10px 15px" }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
