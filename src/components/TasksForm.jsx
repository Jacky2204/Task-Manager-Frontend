import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const TasksForm = ({ value, onCancel, task, onTask }) => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || "Pending",
    priority: task?.priority || "Medium",
    due_date: task?.due_date || "",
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

      const response = await api.patch(`/tasks/${task?.id}`, formData);
      // console.log(response);
      await onTask(); // Refresh tasks
      onCancel();
    } catch (error) {
      setError(
        error.response?.data?.errors?.join(", ") ||
          error.response?.data?.error ||
          "Unable to update task.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/tasks", formData);
      // console.log(response);

      navigate(-1);
    } catch (error) {
      setError(
        error.response?.data?.errors?.join(", ") ||
          error.response?.data?.error ||
          "Unable to create task.",
      );
    } finally {
      setLoading(false);
    }
  };

  // handle Delete task
  const handleDelete = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.delete(`/tasks/${task?.id}`);
      // console.log(response);

      await onTask(); // Refresh tasks

      onCancel();
    } catch (error) {
      setError(
        error.response?.data?.errors?.join(", ") ||
          error.response?.data?.error ||
          "Unable to delete task.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-slate-200/70  min-w-screen flex justify-center items-center">
        {value == "delete" ? (
          <div className=" bg-(--bg-card)/95 rounded-lg h-auto w-auto p-6 shadow-2xl backdrop-blur-xl">
            <h1 className="font-medium">
              Are you sure you want to delete this task permanently?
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
            {/* Update task Form */}
            <form
              onSubmit={handleUpdate}
              className=" my-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10"
            >
              <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
                Update Task
              </h1>

              <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
                Make changes to your task details and save your updates.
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
                {/* title */}
                <label
                  htmlFor="title"
                  className="font-semibold text-[var(--text-body)]"
                >
                  Title
                </label>

                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData?.title}
                  onChange={handleChange}
                  placeholder="Enter your title"
                  //   autoComplete="name"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                />

                {/* description */}
                <label
                  htmlFor="description"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  type="text"
                  name="description"
                  value={formData?.description}
                  onChange={handleChange}
                  placeholder="Enter description"
                  //   autoComplete="email"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                ></textarea>

                {/* status */}
                <label
                  htmlFor="status"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Status
                </label>

                <select
                  name="status"
                  id="status"
                  value={formData?.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                >
                  <option value="Pending">Pending</option>
                  <option value="In_Progress">In Progess</option>
                  <option value="Completed">Completed</option>
                </select>

                {/* priority */}
                <label
                  htmlFor="priority"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Priority
                </label>

                <select
                  name="priority"
                  id="priority"
                  value={formData?.priority}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>

                {/* completion date */}
                <label
                  htmlFor="due_date"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Completion Date
                </label>

                <input
                  id="due_date"
                  type="date"
                  name="due_date"
                  value={formData?.due_date}
                  onChange={handleChange}
                  placeholder="Select Date"
                  //   autoComplete="email"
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
        ) : value == "view" ? (
          <form className=" my-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10">
            <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
              View Task
            </h1>

            <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
              View the details, status, priority, and due date of this task.
            </p>

            <div className="flex flex-col gap-2">
              {/* title */}
              <label
                htmlFor="title"
                className="font-semibold text-[var(--text-body)]"
              >
                Title
              </label>

              <input
                id="title"
                type="text"
                name="title"
                value={formData?.title}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              />

              {/* description */}
              <label
                htmlFor="description"
                className="mt-3 font-semibold text-[var(--text-body)]"
              >
                Description
              </label>

              <textarea
                id="description"
                type="text"
                name="description"
                value={formData?.description}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              ></textarea>

              {/* status */}
              <label
                htmlFor="status"
                className="mt-3 font-semibold text-[var(--text-body)]"
              >
                Status
              </label>

              <input
                id="status"
                type="text"
                name="status"
                value={formData?.status}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              />

              {/* priority */}
              <label
                htmlFor="priority"
                className="mt-3 font-semibold text-[var(--text-body)]"
              >
                Priority
              </label>

              <input
                id="priority"
                type="text"
                name="priority"
                value={formData?.priority}
                disabled={true}
                className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
              />

              {/* completion date */}
              <label
                htmlFor="due_date"
                className="mt-3 font-semibold text-[var(--text-body)]"
              >
                Completion Date
              </label>

              <input
                id="due_date"
                type="text"
                name="due_date"
                value={formData?.due_date}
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
        ) : (
          <>
            {/* create task Form */}
            <form
              onSubmit={handleCreate}
              className="my-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10"
            >
              <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
                Create Task
              </h1>

              <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
                Add a new task by providing the details below.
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
                {/* title */}
                <label
                  htmlFor="title"
                  className="font-semibold text-[var(--text-body)]"
                >
                  Title
                </label>

                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData?.title}
                  onChange={handleChange}
                  placeholder="Enter your title"
                  //   autoComplete="name"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                />

                {/* description */}
                <label
                  htmlFor="description"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  type="text"
                  name="description"
                  value={formData?.description}
                  onChange={handleChange}
                  placeholder="Enter description"
                  //   autoComplete="email"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                ></textarea>

                {/* status */}
                <label
                  htmlFor="status"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Status
                </label>

                <select
                  name="status"
                  id="status"
                  value={formData?.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                >
                  <option value="Pending">Pending</option>
                  <option value="In_Progress">In Progess</option>
                  <option value="Completed">Completed</option>
                </select>

                {/* priority */}
                <label
                  htmlFor="priority"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Priority
                </label>

                <select
                  name="priority"
                  id="priority"
                  value={formData?.priority}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>

                {/* completion date */}
                <label
                  htmlFor="due_date"
                  className="mt-3 font-semibold text-[var(--text-body)]"
                >
                  Completion Date
                </label>

                <input
                  id="due_date"
                  type="date"
                  name="due_date"
                  value={formData?.due_date}
                  onChange={handleChange}
                  placeholder="Select Date"
                  //   autoComplete="email"
                  className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
                />
              </div>
              <div className=" flex justify-end gap-8 mt-6">
                {/* cancel */}
                <button
                  type="button"
                  className="rounded-lg bg-(--bg-card) shadow-2xl backdrop-blur-xl p-3 text-md text-black cursor-pointer hover:underline"
                  onClick={() => {
                    navigate(-1);
                  }}
                >
                  Cancel
                </button>

                {/* create */}
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-100 shadow-2xl backdrop-blur-xl p-3 text-md text-[var(--success)] cursor-pointer hover:underline"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </>
  );
};

export default TasksForm;
