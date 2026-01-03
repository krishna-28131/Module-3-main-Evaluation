import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar({ onSearch }) {
  const { logout, user } = useContext(AuthContext);

  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <input
        placeholder="Search by name or address"
        onChange={(e) => onSearch(e.target.value)}
      />
      <div>
        {user && <span>{user.email} ({user.role})</span>}
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
