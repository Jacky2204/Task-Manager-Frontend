import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  MdOutlineEdit,
  MdOutlineDelete,
  MdOutlineRemoveRedEye,
} from "react-icons/md";
import TasksForm from "../components/TasksForm";
import UsersForm from "../components/UsersForm";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";

const Tasks = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState("user");

  const [btn, setBtn] = useState("tasks");

  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const [value, setValue] = useState("");

  // handle pop up taskForm
  // for open
  const [taskForm, setTaskForm] = useState(false);
  const [selectTask, setSelectTask] = useState([]);

  // handle pop up taskForm
  // for open
  const [userForm, setUserForm] = useState(false);
  const [selectUser, setSelectUser] = useState([]);

  // for task handling error and loading
  const [taskLoading, setTaskLoading] = useState(true);
  const [taskError, setTaskError] = useState("");

  // for task handling error and loading
  const [userLoading, setUserLoading] = useState(true);
  const [userError, setUserError] = useState("");

  // for task pagination
  const [taskPage, setTaskPage] = useState(1);
  const [taskPagination, setTaskPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_entries: 0,
    per_page: 10,
  });

  // for user pagination
  const [userPage, setUserPage] = useState(1);
  const [userPagination, setUserPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_entries: 0,
    per_page: 10,
  });

  const Tasks = async () => {
    try {
      setTaskLoading(true);
      setTaskError("");

      const response = await api.get(`/tasks?page=${taskPage}`);
      setTasks(response?.data?.tasks || []);
      // console.log("task page", response);
      setTaskPagination(
        response.data.pagination || {
          current_page: 1,
          total_pages: 1,
          total_entries: 0,
          per_page: 10,
        },
      );
    } catch (error) {
      setTaskError(error.response?.data?.message || "Failed to fetch tasks.");
    } finally {
      setTaskLoading(false);
    }
  };

  const Users = async () => {
    try {
      setUserLoading(true);
      setUserError("");

      const response = await api.get(`/users?page=${userPage}`);
      setUsers(response?.data?.users || []);
      // console.log("user page", response);
      setUserPagination(
        response.data.pagination || {
          current_page: 1,
          total_pages: 1,
          total_entries: 0,
          per_page: 10,
        },
      );

      // console.log(response?.data?.users || []);
    } catch (error) {
      setUserError(error.response?.data?.message || "Failed to fetch users.");
    } finally {
      setUserLoading(false);
    }
  };

  // for popup taskForm
  const handleTaskForm = (action, task) => {
    setTaskForm(!taskForm);
    setValue(action);
    setSelectTask(task);
  };

  const handleUserFrom = (action, user) => {
    setUserForm(!userForm);
    setValue(action);
    setSelectUser(user);
  };

  // Fetch tasks whenever taskPage changes
  useEffect(() => {
    Tasks();
  }, [taskPage]);

  // Fetch users whenever userPage changes
  useEffect(() => {
    Users();
  }, [userPage]);

  // Initialize role
  useEffect(() => {
    setRole(user?.role);
  }, [user]);

  return (
    <div className="min-h-screen relative items-center">
      {/* forms */}
      <div className="absolute z-50 min-h-screen">
        {/* pop up taskForm */}
        {taskForm && (
          <TasksForm
            onCancel={handleTaskForm}
            value={value}
            task={selectTask}
            onTask={Tasks}
          />
        )}

        {/* pop up userForm */}
        {userForm && (
          <UsersForm
            onCancel={handleUserFrom}
            value={value}
            user={selectUser}
            onUsers={Users}
          />
        )}
      </div>

      <TopBar />
      <h1 className="text-center p-3 text-2xl font-bold">
        {btn == "users" ? "Users" : "Tasks"}
      </h1>
      {role == "admin" ? (
        <div className="flex justify-between items-center mx-3">
          <div className=" flex justify-end items-center mb-2 border-2 border-(--border) rounded-full max-w-min self-end">
            {/* user btn */}
            <button
              className={`rounded-full px-3 py-0.5 sm:text-md cursor-pointer hover:bg-(--success)/50 hover:text-emerald-800 ${btn == "users" ? "bg-(--primary) text-(--btn-text)" : ""}`}
              onClick={() => {
                setBtn("users");
              }}
            >
              Users
            </button>

            {/* task btn */}
            <button
              className={`rounded-full px-3 py-0.5 sm:text-md cursor-pointer hover:bg-(--success)/50 hover:text-emerald-800 ${btn == "tasks" ? "bg-(--primary) text-(--btn-text)" : ""}`}
              onClick={() => {
                setBtn("tasks");
              }}
            >
              Tasks
            </button>
          </div>

          <button
            type="button"
            className="rounded-full px-3 py-0.5 sm:text-md cursor-pointer bg-(--primary) text-(--btn-text) flex items-center gap-1"
            onClick={() => {
              navigate("/admin");
            }}
          >
            <FaPlus />
            Create Admin
          </button>
        </div>
      ) : null}

      {btn == "tasks" ? (
        <>
          {taskLoading ? (
            <p className="text-center mt-5">Loading tasks...</p>
          ) : taskError ? (
            <p className="text-center text-red-600 mt-5">{taskError}</p>
          ) : tasks.length === 0 ? (
            <p className="text-center mt-5">No tasks found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-[98vw] border border-(--border) rounded-lg mx-auto ">
                <thead>
                  <tr className="text-(--primary-light) bg-(--primary-active) text-center ">
                    <th className="p-1 sm:text-sm">Sr.No.</th>
                    <th className="p-1 sm:text-sm">Title</th>
                    <th className="p-1 sm:text-sm">Description</th>
                    <th className="p-1 sm:text-sm">Status</th>
                    <th className="p-1 sm:text-sm">Priority</th>
                    <th className="p-1 sm:text-sm">Completion Date</th>
                    {user?.role === "admin" && (
                      <th className="p-1 ">User Name</th>
                    )}
                    <th className="p-1 ">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task, index) => {
                    return (
                      <tr
                        className={`text-center hover:bg-emerald-400 ${index % 2 == 0 ? "bg-emerald-100" : "bg-emerald-200"}`}
                        key={task.id}
                      >
                        <td className="p-1 border-2 border-(--border) sm:text-sm">
                          {index + 1}
                        </td>
                        <td className="p-1 border-2 border-(--border) sm:text-sm">
                          {task?.title}
                        </td>
                        <td className="p-1 border-2 border-(--border) text-wrap sm:text-sm">
                          {task?.description}
                        </td>
                        <td
                          className={` p-1 border-2 border-(--border) px-1 sm:text-sm`}
                        >
                          <div className="bg-white rounded-full">
                            <p
                              className={`border-2 border-(--border) rounded-full  p-0.5 sm:text-sm ${task?.status.replaceAll("_", " ") == "Completed" ? "bg-(--success)/50 text-emerald-800" : task?.status.replaceAll("_", " ") == "In Progress" ? "bg-(--warning)/50 text-orange-800" : "bg-(--danger)/50 text-red-800"}`}
                            >
                              {task?.status.replaceAll("_", " ")}
                            </p>
                          </div>
                        </td>

                        <td
                          className={`p-1 border-2 border-(--border) px-1 sm:text-sm`}
                        >
                          <div className="bg-white rounded-full">
                            <p
                              className={`border-2 border-(--border) rounded-full  p-0.5 sm:text-sm ${task?.priority == "Low" ? "bg-(--success)/50 text-emerald-800" : task?.priority == "Medium" ? "bg-(--warning)/50 text-orange-800" : "bg-(--danger)/50 text-red-800"}`}
                            >
                              {task?.priority}
                            </p>
                          </div>
                        </td>
                        <td className="p-1 border-2 border-(--border) sm:text-sm">
                          {task?.due_date.split("-").reverse().join("/")}
                        </td>
                        {user?.role === "admin" && (
                          <td className="border-2 border-(--border) sm:text-sm">
                            {task?.user?.name || "User"}
                          </td>
                        )}

                        <td className="border-2 border-(--border)">
                          <div className="gap-2  flex items-center justify-center p-1">
                            {/* view */}
                            <button
                              className="rounded-lg bg-blue-50 p-2 text-sm text-[var(--info)] cursor-pointer "
                              onClick={() => {
                                handleTaskForm("view", task);
                              }}
                            >
                              <MdOutlineRemoveRedEye className="md:h-5 md:w-5" />
                            </button>
                            {/* edit */}
                            <button
                              className="rounded-lg bg-emerald-50 p-2 text-sm text-[var(--success)] cursor-pointer "
                              onClick={() => {
                                handleTaskForm("edit", task);
                              }}
                            >
                              <MdOutlineEdit className="md:h-5 md:w-5" />
                            </button>

                            {/* delete */}
                            <button
                              className="rounded-lg bg-red-50 p-2 text-sm text-[var(--danger)] cursor-pointer"
                              onClick={() => {
                                handleTaskForm("delete", task);
                              }}
                            >
                              <MdOutlineDelete className="h-5 w-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Add Pagination */}
          <div className="flex justify-center items-center gap-4 p-5">
            <button
              onClick={() => setTaskPage(taskPage - 1)}
              disabled={taskPage <= 1}
              className="px-4 py-2 bg-(--primary) text-white rounded disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <span>
              Page {taskPagination.current_page || 1} of{" "}
              {taskPagination.total_pages || 1}
            </span>

            <button
              onClick={() => setTaskPage(taskPage + 1)}
              disabled={taskPage >= (taskPagination.total_pages || 1)}
              className="px-4 py-2 bg-(--primary) text-white rounded disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <>
          {userLoading ? (
            <p className="text-center mt-5">Loading users...</p>
          ) : userError ? (
            <p className="text-center text-red-600 mt-5">{userError}</p>
          ) : users.length === 0 ? (
            <p className="text-center mt-5">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-[98vw] border border-(--border) rounded-lg mx-auto ">
                <thead>
                  <tr className="text-(--primary-light) bg-(--primary-active) text-center ">
                    <th className="p-1 sm:text-sm">Sr.No.</th>
                    <th className="p-1 sm:text-sm">Name</th>
                    <th className="p-1 sm:text-sm">Email</th>
                    <th className="p-1 sm:text-sm">Role</th>
                    <th className="p-1 sm:text-sm">Tasks</th>
                    <th className="p-1 ">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => {
                    return (
                      <tr
                        className={`text-center hover:bg-emerald-400 ${index % 2 == 0 ? "bg-emerald-100" : "bg-emerald-200"}`}
                        key={user.id}
                      >
                        <td className="p-1 border-2 border-(--border) sm:text-sm">
                          {index + 1}
                        </td>
                        <td className="p-1 border-2 border-(--border) sm:text-sm">
                          {user?.name}
                        </td>
                        <td className="p-1 border-2 border-(--border) text-wrap sm:text-sm">
                          {user?.email}
                        </td>

                        <td
                          className={`p-1 border-2 border-(--border) px-1 sm:text-sm`}
                        >
                          <div className="bg-white rounded-full">
                            <p
                              className={`border-2 border-(--border) rounded-full  p-0.5 sm:text-sm ${user?.role == "admin" ? "bg-(--danger)/50 text-red-800" : "bg-(--success)/50 text-emerald-800"}`}
                            >
                              {user?.role}
                            </p>
                          </div>
                        </td>
                        <td className="p-1 border-2 border-(--border) sm:text-sm">
                          {user?.tasks?.length}
                        </td>

                        <td className="border-2 border-(--border)">
                          <div className="gap-2  flex items-center justify-center p-1">
                            {/* view */}
                            <button
                              className="rounded-lg bg-blue-50 p-2 text-sm text-[var(--info)] cursor-pointer "
                              onClick={() => {
                                handleUserFrom("view", user);
                              }}
                            >
                              <MdOutlineRemoveRedEye className="md:h-5 md:w-5" />
                            </button>
                            {/* edit */}
                            <button
                              className="rounded-lg bg-emerald-50 p-2 text-sm text-[var(--success)] cursor-pointer "
                              onClick={() => {
                                handleUserFrom("edit", user);
                              }}
                            >
                              <MdOutlineEdit className="md:h-5 md:w-5" />
                            </button>

                            {/* delete */}
                            <button
                              className="rounded-lg bg-red-50 p-2 text-sm text-[var(--danger)] cursor-pointer"
                              onClick={() => {
                                handleUserFrom("delete", user);
                              }}
                            >
                              <MdOutlineDelete className="h-5 w-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Add Pagination */}
          <div className="flex justify-center items-center gap-4 p-5">
            <button
              onClick={() => setUserPage(userPage - 1)}
              disabled={userPage <= 1}
              className="px-4 py-2 bg-(--primary) text-white rounded disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <span>
              Page {userPagination.current_page || 1} of{" "}
              {userPagination.total_pages || 1}
            </span>

            <button
              onClick={() => setUserPage(userPage + 1)}
              disabled={userPage >= (userPagination.total_pages || 1)}
              className="px-4 py-2 bg-(--primary) text-white rounded disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      )}

      <Sidebar />
    </div>
  );
};

export default Tasks;
