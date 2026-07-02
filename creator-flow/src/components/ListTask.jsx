import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "DONE") return task.isDone;
    if (filter === "NOT_DONE") return !task.isDone;
    return true;
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="card shadow text-center p-5 mt-4">
        <i className="bi bi-camera-video display-1 text-secondary"></i>
        <h3 className="mt-3">Nothing here yet</h3>
        <p className="text-muted">Time to plan your next viral content idea!</p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
