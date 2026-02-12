import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "./Navbar";


const AdminDashboard = () => {
  const { user, addTask, tasks } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [employeeName, setEmployeeName] = useState("");


  const createTask = () => {
    if (!title || !assignedTo || !dueDate || !employeeName) return;

    addTask({
      title,
      description,
      assignedTo,
      employeeName, // NEW
      priority,
      assignedDate: new Date().toLocaleDateString(),
      dueDate,
    });

    setTitle("");
    setDescription("");
    setAssignedTo("");
    setEmployeeName(""); // reset
    setPriority("Medium");
    setDueDate("");
  };


  return (
    <>
      <Navbar title="ADMIN DASHBOARD" />

      {/* GREETING */}
      <div className="px-8 mt-6">
        <h2 className="text-2xl font-bold text-amber-300">
          Hello {user.name} 💖
        </h2>
      </div>

      {/* CENTERED ASSIGN TASK FORM */}
      <div className="flex justify-center mt-10">
        <div className="w-full max-w-2xl bg-zinc-900 border border-amber-700/60 rounded-2xl p-8 shadow-lg">
          <h3 className="text-lg text-amber-400 mb-6 text-center font-semibold">
            Assign Task
          </h3>

          <input
            className="w-full mb-4 px-4 py-2 rounded bg-black border border-amber-800/40"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full mb-4 px-4 py-2 rounded bg-black border border-amber-800/40"
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            className="w-full mb-4 px-4 py-2 rounded bg-black border border-amber-800/40"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <input
            className="w-full mb-4 px-4 py-2 rounded bg-black border border-amber-800/40"
            placeholder="Employee Name"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
          />

          <input
            className="w-full mb-4 px-4 py-2 rounded bg-black border border-amber-800/40"
            placeholder="Employee Email"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
          />

          <select
            className="w-full mb-6 px-4 py-2 rounded bg-black border border-amber-800/40"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button
            onClick={createTask}
            className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-2 rounded transition"
          >
            Assign Task
          </button>
        </div>
      </div>

      {/* ADMIN TASK LIST */}
      <div className="px-8 mt-12">
        <h3 className="text-xl font-semibold text-amber-400 mb-4">
          Assigned Tasks
        </h3>

        <div className="space-y-4">
          {tasks.length === 0 && (
            <p className="text-gray-500">No tasks assigned yet.</p>
          )}

          {tasks.map((task, index) => (
            <div
              key={index}
              className="w-full bg-zinc-900 border border-amber-800/60
                   rounded-xl px-6 py-4 flex justify-between items-center
                   hover:border-amber-500 transition duration-300"
            >
              <div>
                <h4 className="font-semibold text-gray-100">
                  {task.title}
                </h4>

                <p className="text-sm text-gray-400">
                  Due: {task.dueDate}
                </p>

                <p className="text-sm text-amber-300">
                  Assigned To: {task.assignedTo}
                </p>
              </div>

              <span
                className={`text-sm font-bold ${task.priority === "High"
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

export default AdminDashboard;
