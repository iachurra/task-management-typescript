import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

const Login: React.FC = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();
  if (isLoading) return <div>Loading...</div>;
  if (isAuthenticated) return <div>You are already logged in.</div>;
  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h2>Sign in to access your tasks</h2>
      <button onClick={() => loginWithRedirect()}>Login</button>
    </div>
  );
};

export default Login;
