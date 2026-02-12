import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "./Navbar";
import TaskCard from "./TaskCard";

const EmployeeDashboard = () => {
  const { user, tasks } = useContext(AuthContext);

  const myTasks = tasks.filter(
    (task) => task.assignedTo === user.email
  );

  return (
    <>
      <Navbar title="EMPLOYEE DASHBOARD" />

      {/* GREETING */}
      <div className="px-8 mt-6">
        <h2 className="text-2xl font-bold text-amber-300">
          Hello {user.name} 💖
        </h2>
      </div>

      {/* SLIDABLE TASKS */}
      <div className="px-8 mt-6 flex gap-6 overflow-x-auto pb-4">
        {myTasks.map((task, index) => (
          <TaskCard key={index} task={task} />
        ))}
      </div>
      {/* TASK LIST SECTION */}
<div className="px-8 mt-12">
  <h3 className="text-xl font-semibold text-amber-400 mb-4">
    Task List
  </h3>

  <div className="space-y-4">
    {myTasks.map((task, index) => (
      <div
        key={index}
        className="w-full bg-zinc-900 border border-amber-700/50
                   rounded-xl px-6 py-4 flex justify-between items-center
                   hover:border-amber-500 transition"
      >
        <div>
          <h4 className="font-semibold text-gray-100">
            {task.title}
          </h4>
          <p className="text-sm text-gray-400">
            Assigned: {task.assignedDate} | Due: {task.dueDate}
          </p>
        </div>

        <span
          className={`text-sm font-bold ${
            task.priority === "High"
              ? "text-red-400"
              : task.priority === "Medium"
              ? "text-yellow-400"
              : "text-green-400"
          }`}
        >
          {task.priority}
        </span>
      </div>
    ))}
  </div>
</div>

    </>
  );
};

export default EmployeeDashboard;
