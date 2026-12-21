import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const UsersForm = ({ value, onCancel, user, onUsers }) => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "",
  });

  // handle change data in form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");

      const response = await api.patch(`/user/${user?.id}`, formData);
      // console.log(response);

      await onUsers();
      onCancel();
    } catch (error) {
      setError(
        error.response?.data?.errors?.join(", ") ||
          error.response?.data?.error ||
          "Unable to update user.",
      );
      console.log(
        error.response?.data?.errors?.join(", ") ||
          error.response?.data?.error ||
          "Unable to update user.",
      );
    } finally {
      setLoading(false);
    }
  };

  // handle Delete user
  const handleDelete = async () => {
    // console.log(user?.id);
    try {
      setLoading(true);
      setError("");

      const response = await api.delete(`/user/${user?.id}`);
      // console.log(response);

      await onUsers();
      onCancel();
    } catch (error) {
      setError(
        error.response?.data?.errors?.join(", ") ||
          error.response?.data?.error ||
          "Unable to delete user.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-slate-200/70 top-0  min-w-screen flex justify-center items-center ">
        {value == "delete" ? (
          <div className=" bg-(--bg-card)/95 rounded-lg h-auto w-auto p-6 shadow-2xl backdrop-blur-xl">
            <h1 className="font-medium">
              Are you sure you want to delete this user permanently?
            </h1>
            <div className=" flex justify-end gap-8 mt-6">
              {/* cancel */}
              <button
                type="button"
                className="rounded-lg bg-(--bg-card) shadow-2xl backdrop-blur-xl p-3 text-md text-black cursor-pointer hover:underline"
                onClick={onCancel}
              >
                Cancel
              </button>
              {/* delete */}
              <button
                type="submit"
                className="rounded-lg bg-red-50 shadow-2xl backdrop-blur-xl p-3 text-md text-[var(--danger)] cursor-pointer hover:underline"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ) : value == "edit" ? (
          <>
            {/* Update user Form */}
            <form
              onSubmit={handleUpdate}
              className="  my-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10"
            >
              <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
                Update User
              </h1>

              <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
                Make changes to users details and save your updates.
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
                {/* name */}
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
                  value={formData?.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  //   autoComplete="name"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                />

                {/* email */}
                <label
                  htmlFor="email"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="text"
                  name="email"
                  value={formData?.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  //   autoComplete="email"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                />

                {/* role */}
                <label
                  htmlFor="role"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Role
                </label>

                <select
                  name="role"
                  id="role"
                  value={formData?.role}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className=" flex justify-end gap-8 mt-6">
                {/* cancel */}
                <button
                  type="button"
                  className="rounded-lg bg-(--bg-card) shadow-2xl backdrop-blur-xl p-3 text-md text-black cursor-pointer hover:underline"
                  onClick={onCancel}
                >
                  Cancel
                </button>

                {/* update */}
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-100 shadow-2xl backdrop-blur-xl p-3 text-md text-[var(--success)] cursor-pointer hover:underline"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Update"}
                </button>
              </div>
            </form>
          </>
        ) : (
          // view
          <form className="  my-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10">
            <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
              View User
            </h1>

            <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
              View the name, email and role of this user.
            </p>

            <div className="flex flex-col gap-2">
              {/* name */}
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
                value={formData?.name}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              />

              {/* email */}
              <label
                htmlFor="email"
                className="mt-3 font-semibold text-[var(--text-body)]"
              >
                Email
              </label>

              <input
                id="email"
                type="text"
                name="email"
                value={formData?.email}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              />

              {/* role */}
              <label
                htmlFor="role"
                className="mt-3 font-semibold text-[var(--text-body)]"
              >
                Role
              </label>

              <input
                id="role"
                type="text"
                name="role"
                value={formData?.role}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              />
            </div>

            <div className=" flex justify-end gap-8 mt-6">
              {/* cancel */}
              <button
                type="button"
                className="rounded-lg bg-(--bg-card) shadow-2xl backdrop-blur-xl p-3 text-md text-black cursor-pointer hover:underline"
                onClick={onCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default UsersForm;
