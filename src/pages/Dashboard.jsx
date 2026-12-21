import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/axios";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState();
  const [tasks, setTasks] = useState();

  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [inProgressTasks, setInProgressTasks] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);

  const Users = async () => {
    try {
      const response = await api.get("/user");
      const userData = response?.data?.users || [];
      setUsers(userData);
      setTotalUsers(userData.length);
    } catch (error) {
      console.log(error);
    }
  };

  const Tasks = async () => {
    try {
      const response = await api.get("/task");
      const taskData = response?.data?.tasks || [];
      setTasks(taskData);

      setTotalTasks(taskData.length);

      setCompletedTasks(
        taskData.filter((task) => task.status === "Completed").length,
      );
      setPendingTasks(
        taskData.filter((task) => task.status === "Pending").length,
      );
      setInProgressTasks(
        taskData.filter((task) => task.status === "In_Progress").length,
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Users();
    Tasks();
  }, []);

  return (
    <div className=" ">
      <TopBar />

      <div>
        {/* KPI's */}
        <div className="sm:flex justify-around items-center my-8 gap-14 w-[96vw] mx-auto">
          {/* card */}
          {user?.role == "admin" ? (
            <div className="m-2 sm:m-0 rounded-xl border border-white/30 bg-[var(--bg-card)] sm:py-4 sm:px-10 shadow-2xl backdrop-blur-xl w-auto  ">
              <h1 className="text-sm md:text-md font-bold text-center">
                Total Users:
              </h1>
              <p className="text-sm md:text-md font-bold text-center">
                {totalUsers}
              </p>
            </div>
          ) : null}

          <div className="m-2 sm:m-0 rounded-xl border border-white/30 bg-[var(--bg-card)] sm:py-4 sm:px-10 shadow-2xl backdrop-blur-xl w-auto ">
            <h1 className="text-sm md:text-md font-bold text-center">
              Total Tasks:
            </h1>
            <p className="text-sm md:text-md font-bold text-center">
              {totalTasks}
            </p>
          </div>

          <div className="m-2 sm:m-0 rounded-xl border border-white/30 bg-[var(--bg-card)] sm:py-4 sm:px-10 shadow-2xl backdrop-blur-xl  w-auto">
            <h1 className="text-sm md:text-md font-bold text-center">
              Completed Tasks:
            </h1>
            <p className="text-sm md:text-md font-bold text-center">
              {completedTasks}
            </p>
          </div>

          <div className="m-2 sm:m-0 rounded-xl border border-white/30 bg-[var(--bg-card)] sm:py-4 sm:px-10 shadow-2xl backdrop-blur-xl  w-auto">
            <p className="text-sm md:text-md font-bold text-center">
              Pending Tasks:
            </p>
            <p className="text-sm md:text-md font-bold text-center">
              {pendingTasks}
            </p>
          </div>

          <div className="m-2 sm:m-0 rounded-xl border border-white/30 bg-[var(--bg-card)] sm:py-4 sm:px-10 shadow-2xl backdrop-blur-xl  w-auto">
            <h1 className="text-sm md:text-md font-bold text-center">
              In Progress Tasks:
            </h1>
            <p className="text-sm md:text-md font-bold text-center">
              {inProgressTasks}
            </p>
          </div>
        </div>
      </div>

      <button onClick={logout}>Logout</button>
      <Sidebar />
    </div>
  );
};

export default Dashboard;
