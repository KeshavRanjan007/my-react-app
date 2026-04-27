import React from "react";

function Login() {

  const handleLogin = () => {
    console.log("Login button clicked successfully");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Page</h2>

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;