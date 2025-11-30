import { useEffect, useState } from "react";
import { auth } from "../firebase";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    auth.onAuthStateChanged((u) => {
      if (u) setUser(u);
      else window.location.href = "/";
    });
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      {user && <p>Welcome: {user.email}</p>}
    </div>
  );
}
