import { Link } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const NavBar = () => {
  const { logout } = useAuthContext();

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <h2 style={{ color: "#fff" }}>FitFreak</h2>
      </div>

      <div style={styles.right}>
        <Link style={styles.link} to="/dashboard">Dashboard</Link>
        <Link style={styles.link} to="/workouts">Workouts</Link>
        <Link style={styles.link} to="/diet">Diet</Link>
        <Link style={styles.link} to="/schedule">Schedule</Link>
        <Link style={styles.link} to="/reports">Reports</Link>
        <Link style={styles.link} to="/profile">Profile</Link>

        <button style={styles.logoutBtn} onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    width: "100%",
    padding: "10px 20px",
    backgroundColor: "#111",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {},
  right: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
  },
  logoutBtn: {
    background: "#ff4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  },
};

export default NavBar;
