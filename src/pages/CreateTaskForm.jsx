import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import TasksForm from "../components/TasksForm";

const CreateTaskForm = () => {
  return (
    <div className="min-h-screen border border-b-blue-400">
      <TopBar />
      <TasksForm value={"create"}/>

      <Sidebar />
    </div>
  );
};

export default CreateTaskForm;
