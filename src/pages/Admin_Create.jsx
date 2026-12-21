import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";

const Admin_Create = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (user && user?.role != "admin") {
      setError("Only admin create another admin.");
      return;
    }

    if (formData.password !== formData.password_confirmation) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await api.create("/admin", formData);

      navigate("/login");
    } catch (error) {
      const errors = error.response?.data?.errors;

      setError(
        Array.isArray(errors) ? errors.join(", ") : "Registration failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden  px-4 py-10 sm:px-6">
      {/* Register Form */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 my-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10"
      >
        <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
          Create Account
        </h1>

        <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
          Register for Task Management System
        </p>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-[var(--danger)]"
          >
            {error}
          </p>
        )}

        <div className="flex flex-col gap-2">
          {/* Name */}
          <label
            htmlFor="name"
            className="font-semibold text-[var(--text-body)]"
          >
            Name
          </label>

          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            autoComplete="name"
            className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
            required
          />

          {/* Email */}
          <label
            htmlFor="email"
            className="mt-3 font-semibold text-[var(--text-body)]"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
            required
          />

          {/* Password */}
          <label
            htmlFor="password"
            className="mt-3 font-semibold text-[var(--text-body)]"
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            autoComplete="new-password"
            className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
            required
          />

          {/* Confirm Password */}
          <label
            htmlFor="password_confirmation"
            className="mt-3 font-semibold text-[var(--text-body)]"
          >
            Confirm Password
          </label>

          <input
            id="password_confirmation"
            type="password"
            name="password_confirmation"
            value={formData.password_confirmation}
            onChange={handleChange}
            placeholder="Confirm password"
            autoComplete="new-password"
            className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
            required
          />
        </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-7 w-full rounded-lg bg-[var(--primary)] px-6 py-3 font-semibold text-white shadow-md transition-all duration-200 cursor-pointer hover:bg-[var(--primary-hover)] "
        >
          {loading ? "Creating..." : "create"}
        </button>

        {/* Login Link */}
        {/* <p className="mt-6 text-center text-sm text-[var(--text-body)] sm:text-base">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] hover:underline"
          >
            Login
          </Link>
        </p> */}
      </form>
    </div>
  );
};

export default Admin_Create;
