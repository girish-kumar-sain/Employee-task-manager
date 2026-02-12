const priorityColors = {
  High: "text-red-400",
  Medium: "text-yellow-400",
  Low: "text-green-400",
};

const TaskCard = ({ task }) => {
  return (
    <div className="min-w-[500px] rounded-2xl bg-amber-900 p-[2px]">
      <div className="rounded-2xl bg-amber-700 p-[2px]">
        <div className="rounded-2xl bg-amber-500 p-[1px]">
          <div className="bg-zinc-900 rounded-2xl p-4 h-full
                          transform transition duration-300 hover:-translate-y-2">

            <h3 className="text-lg font-semibold text-gray-100 mb-2">
              {task.title}
            </h3>

            <p className="text-sm text-gray-400 mb-2">
              {task.description}
            </p>

            <div className="text-xs text-gray-400 space-y-1 mb-3">
              <p>Assigned: {task.assignedDate}</p>
              <p>Due: {task.dueDate}</p>
            </div>

            <span className={`text-xs font-bold ${priorityColors[task.priority]}`}>
              Priority: {task.priority}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
