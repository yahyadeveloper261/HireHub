import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authApi";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register: registerField,
    handleSubmit,
    watch,
    getValues,
    setError: setFieldError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
    },
  });

  const password = watch("password") || "";

  const hasLength = password.length >= 8 && password.length <= 20;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  const strengthCount = [hasLength, hasUppercase, hasNumber].filter(
    Boolean,
  ).length;

  const isStrongPassword = strengthCount === 3;

  const handleRegister = async (formData) => {
    setError("");
    setSuccess("");

    const { confirmPassword, ...userData } = formData;

    try {
      const data = await registerUser({
        ...userData,
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
      });

      setSuccess(data.message || "Account created successfully!");

      reset();
      setShowPassword(false);
      setShowConfirmPassword(false);

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      if (err.errors?.length) {
        let hasFieldError = false;

        err.errors.forEach((item) => {
          const field = item.field || item.path?.[0];

          if (["name", "email", "password", "role"].includes(field)) {
            setFieldError(field, {
              type: "server",
              message: item.message,
            });

            hasFieldError = true;
          }
        });

        if (!hasFieldError) {
          setError(err.message || "Registration failed");
        }
      } else {
        setError(err.message || "Registration failed. Please try again.");
      }
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const invalidStyle =
    "border-red-400 focus:border-red-500 focus:ring-red-500/10";

  const errorStyle = "mt-1.5 text-xs font-medium text-red-500";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4 py-8 sm:px-6">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/30 blur-3xl" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Logo */}
        <div className="mb-6 text-center sm:mb-7">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-2xl font-extrabold text-white shadow-lg shadow-blue-200">
              H
            </span>

            <span className="text-3xl font-extrabold tracking-tight text-slate-900">
              Hire<span className="text-blue-600">Hub</span>
            </span>
          </Link>

          <p className="mt-2 text-sm text-slate-500">
            Create your account and get started.
          </p>
        </div>

        {/* Register Card */}
        <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-5 shadow-2xl shadow-blue-900/10 backdrop-blur-xl sm:p-8">
          {/* Top Accent */}
          <div className="mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500" />

          {/* Heading */}
          <div className="mb-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              ✨
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Create Account
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Join HireHub and take the next step in your career.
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

          {/* Success */}
          {success && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-3.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-600">
                ✓
              </span>

              <p className="text-sm leading-5 text-green-700">{success}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(handleRegister)}
            noValidate
            className="space-y-4"
          >
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                {...registerField("name", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 40,
                    message: "Name cannot exceed 40 characters",
                  },
                  validate: (value) =>
                    value.trim().length >= 3 ||
                    "Name must be at least 3 characters",
                  onChange: () => {
                    clearErrors("name");
                    setError("");
                  },
                })}
                className={`${inputClass} ${errors.name ? invalidStyle : ""}`}
              />

              {errors.name && (
                <p className={errorStyle}>{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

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
                className={`${inputClass} ${errors.email ? invalidStyle : ""}`}
              />

              {errors.email && (
                <p className={errorStyle}>{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  {...registerField("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                    maxLength: {
                      value: 20,
                      message: "Password cannot exceed 20 characters",
                    },
                    validate: {
                      uppercase: (value) =>
                        /[A-Z]/.test(value) ||
                        "Password must contain an uppercase letter",
                      number: (value) =>
                        /[0-9]/.test(value) || "Password must contain a number",
                    },
                    onChange: () => {
                      clearErrors("password");
                      clearErrors("confirmPassword");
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

              {errors.password && (
                <p className={errorStyle}>{errors.password.message}</p>
              )}

              {password && !errors.password && (
                <div className="mt-3 space-y-2 rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">
                      Password strength
                    </span>

                    <span
                      className={`text-xs font-bold ${
                        isStrongPassword ? "text-green-600" : "text-blue-600"
                      }`}
                    >
                      {isStrongPassword ? "Strong" : "In progress"}
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`h-1.5 flex-1 rounded-full transition ${
                          strengthCount >= level
                            ? isStrongPassword
                              ? "bg-green-500"
                              : "bg-blue-500"
                            : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  <p
                    className={`text-xs ${
                      isStrongPassword ? "text-green-600" : "text-slate-500"
                    }`}
                  >
                    {isStrongPassword
                      ? "Strong password"
                      : "Password needs an uppercase letter and a number"}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  {...registerField("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === getValues("password") ||
                      "Passwords do not match",
                    deps: ["password"],
                    onChange: () => {
                      clearErrors("confirmPassword");
                      setError("");
                    },
                  })}
                  className={`${inputClass} pr-16 ${
                    errors.confirmPassword ? invalidStyle : ""
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold tracking-wide text-blue-600 transition hover:text-blue-800"
                >
                  {showConfirmPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className={errorStyle}>{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Register As
              </label>

              <select
                {...registerField("role", {
                  required: "Please select a role",
                  onChange: () => {
                    clearErrors("role");
                    setError("");
                  },
                })}
                className={`${inputClass} cursor-pointer ${
                  errors.role ? invalidStyle : ""
                }`}
              >
                <option value="">Select Role</option>
                <option value="candidate">candidate</option>
                <option value="employer">employer</option>
              </select>

              {errors.role && (
                <p className={errorStyle}>{errors.role.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200/70 transition duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating Account...
                </>
              ) : (
                "Create Account →"
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-7 border-t border-slate-100 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-blue-600 transition hover:text-blue-800 hover:underline"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} HireHub. All rights reserved.
        </p>
      </div>
    </div>
  );
}
