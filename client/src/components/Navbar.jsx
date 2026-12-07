import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  // Get logged-in user's role
  const role = localStorage.getItem("role");

  // Get dashboard path according to user role
  const dashboardPath =
    role === "candidate"
      ? "/candidate/dashboard"
      : role === "employer"
        ? "/employer/dashboard"
        : role === "admin"
          ? "/admin/dashboard"
          : "/";

  // Navbar link styling
  const navLinkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
    }`;

  // Close mobile menu
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    closeMenu();
    navigate("/login");
  };

  // Hide Navbar for Admin
  if (role === "admin") {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-xl font-extrabold text-white shadow-lg shadow-blue-500/25 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
            H
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Hire<span className="text-blue-600">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/jobs" className={navLinkClass}>
            Find Jobs
          </NavLink>

          {role === "candidate" && (
            <NavLink to="/saved-jobs" className={navLinkClass}>
              Saved Jobs
            </NavLink>
          )}

          {isLoggedIn && (
            <NavLink to={dashboardPath} className={navLinkClass}>
              Dashboard
            </NavLink>
          )}

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="group flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-5 py-2.5 text-sm font-bold text-red-600 transition-all duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white"
            >
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12H3m0 0l4-4m-4 4l4 4m5-12h5a2 2 0 012 2v12a2 2 0 01-2 2h-5"
                />
              </svg>
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30"
              >
                Get Started
                <span className="ml-2">→</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 md:hidden"
        >
          {menuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-5 shadow-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            <NavLink to="/" end onClick={closeMenu} className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/jobs" onClick={closeMenu} className={navLinkClass}>
              Find Jobs
            </NavLink>

            {role === "candidate" && (
              <NavLink
                to="/saved-jobs"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Saved Jobs
              </NavLink>
            )}

            {isLoggedIn && (
              <NavLink
                to={dashboardPath}
                onClick={closeMenu}
                className={navLinkClass}
              >
                Dashboard
              </NavLink>
            )}

            <NavLink to="/about" onClick={closeMenu} className={navLinkClass}>
              About
            </NavLink>

            {/* Mobile Auth Buttons */}
            <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-5">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="w-full rounded-xl bg-red-50 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="w-full rounded-xl border border-blue-200 py-3 text-center text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="w-full rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                  >
                    Get Started →
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
