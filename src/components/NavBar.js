import { Link, useLocation } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const NavBar = () => {
  const { logout } = useAuthContext();
  const location = useLocation();

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/workouts", label: "Workouts" },
    { to: "/diet", label: "Diet" },
    { to: "/schedule", label: "Schedule" },
    { to: "/reports", label: "Reports" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <nav className="w-full bg-white shadow-md px-8 py-4 flex items-center justify-between border-b">
      <h1 className="text-2xl font-semibold text-gray-800">FitFreak</h1>

      <div className="flex items-center space-x-6">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`text-gray-700 hover:text-blue-600 transition ${
              location.pathname === l.to ? "text-blue-600 font-medium" : ""
            }`}
          >
            {l.label}
          </Link>
        ))}

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
