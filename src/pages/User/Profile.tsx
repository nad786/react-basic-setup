import { useAuth } from "../../hooks/useAuth";


const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div style={{ padding: 20 }}>
      <h1>Your Profile</h1>

      <p><strong>Name:</strong> {user.name || "N/A"}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>

      <button onClick={logout} style={{ marginTop: 20 }}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
