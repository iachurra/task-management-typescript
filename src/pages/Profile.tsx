import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

export interface Auth0User {
  name?: string;
  email?: string;
  picture?: string;
}

const Profile: React.FC = () => {
  const { user, isAuthenticated, isLoading, logout } = useAuth0();
  if (isLoading) return <div>Loading...</div>;
  if (!isAuthenticated) return <div>Please log in to view your profile.</div>;
  const typedUser = user as Auth0User | undefined;
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      {typedUser?.picture && (
        <img src={typedUser.picture} alt="Profile" style={{ borderRadius: "50%", width: 80, height: 80 }} />
      )}
      <h2>{typedUser?.name}</h2>
      <div>{typedUser?.email}</div>
      <button style={{ marginTop: 16 }} onClick={() => logout({ returnTo: window.location.origin })}>Logout</button>
    </div>
  );
};

export default Profile;
