import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminSidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const links = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
    { name: "Manage Users", path: "/admin/users", icon: "👥" },
    { name: "Manage Jobs", path: "/admin/jobs", icon: "💼" },
    { name: "Manage Applications", path: "/admin/applications", icon: "📄" },
  ];

  const handleLogout = async () => {
    await logout();

    setIsOpen(false);
    navigate("/login");
  };

  return (
    <>
      {isOpen && (
        <aside className="fixed left-0 top-0 z-40 flex min-h-screen w-64 flex-col bg-gray-900 p-5 text-white shadow-xl">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-blue-400">HireHub Admin</h2>

            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl hover:text-red-400"
            >
              ×
            </button>
          </div>

          <nav className="flex-1 space-y-3">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <span>{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            className="mt-6 w-full rounded-lg bg-red-600 px-4 py-3 text-left text-white hover:bg-red-700"
          >
            🚪 Logout
          </button>
        </aside>
      )}
    </>
  );
}
