import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authApi";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [successMesg, setSuccessMesg] = useState("");

  const {
    register: registerField,
    handleSubmit,
    setError: setFieldError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Login function
  const handleLogin = async (formData) => {
    setError("");
    setSuccessMesg("");

    try {
      const data = await loginUser({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      // Update authentication state
      login(data.token);

      // Save user role
      localStorage.setItem("role", data.user.role);

      setSuccessMesg(data.message || "Login successful!");

      setTimeout(() => {
        if (data.user.role === "admin") {
          navigate("/admin/dashboard");
        } else if (data.user.role === "employer") {
          navigate("/employer/dashboard");
        } else {
          navigate("/candidate/dashboard");
        }
      }, 1000);
    } catch (err) {
      if (Array.isArray(err.errors) && err.errors.length > 0) {
        let hasFieldError = false;

        err.errors.forEach((item) => {
          const field = item.field || item.path?.[0];

          if (["email", "password"].includes(field)) {
            setFieldError(field, {
              type: "server",
              message: item.message,
            });

            hasFieldError = true;
          }
        });

        if (!hasFieldError) {
          setError(err.message || "Login failed");
        }
      } else {
        setError(err.message || "Invalid email or password");
      }
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 pl-12 pr-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const invalidStyle =
    "border-red-400 focus:border-red-500 focus:ring-red-500/10";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4 py-8 sm:px-6">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/30 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="mb-7 text-center sm:mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-2xl font-extrabold text-white shadow-lg shadow-blue-200">
              H
            </span>

            <span className="text-3xl font-extrabold tracking-tight text-slate-900">
              Hire<span className="text-blue-600">Hub</span>
            </span>
          </Link>

          <p className="mt-2 text-sm text-slate-500">
            Find opportunities. Build your future.
          </p>
        </div>

        {/* Login Card */}
        <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-5 shadow-2xl shadow-blue-900/10 backdrop-blur-xl sm:p-8">
          {/* Top Accent */}
          <div className="mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500" />

          {/* Heading */}
          <div className="mb-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              👋
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Login to continue to your HireHub account and explore new
              opportunities.
            </p>
          </div>

          {/* General Error */}
          {error && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-3.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-600">
                !
              </span>

              <p className="text-sm leading-5 text-red-600">{error}</p>
            </div>
          )}

          {/* Success Message */}
          {successMesg && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-3.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-600">
                ✓
              </span>

              <p className="text-sm leading-5 text-green-700">{successMesg}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(handleLogin)}
            noValidate
            className="space-y-5"
          >
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>

                <input
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  {...registerField("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                    onChange: () => {
                      clearErrors("email");
                      setError("");
                    },
                  })}
                  className={`${inputClass} ${
                    errors.email ? invalidStyle : ""
                  }`}
                />
              </div>

              {errors.email && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  {...registerField("password", {
                    required: "Password is required",
                    onChange: () => {
                      clearErrors("password");
                      setError("");
                    },
                  })}
                  className={`${inputClass} pr-16 ${
                    errors.password ? invalidStyle : ""
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold tracking-wide text-blue-600 transition hover:text-blue-800"
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {/* Backend Zod Error */}
              {errors.password && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200/70 transition duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:shadow-blue-200/80 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Logging in...
                </>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-7 border-t border-slate-100 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-blue-600 transition hover:text-blue-800 hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} HireHub. All rights reserved.
        </p>
      </div>
    </div>
  );
}
