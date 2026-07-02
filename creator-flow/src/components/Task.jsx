import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/actions";

function Task({ task }) {
  const dispatch = useDispatch();

  const handleEdit = () => {
    const newDescription = prompt("Edit your content task:", task.description);

    if (newDescription && newDescription.trim() !== "") {
      dispatch(editTask(task.id, newDescription));
    }
  };

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  return (
    <div
      className={`card shadow p-3 mb-3 border-start border-5 ${
        task.isDone ? "border-success" : "border-warning"
      }`}
    >
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h5
            className={
              task.isDone ? "text-decoration-line-through text-muted" : ""
            }
          >
            {task.description}
          </h5>

          <span
            className={`badge ${
              task.isDone ? "bg-success" : "bg-warning text-dark"
            }`}
          >
            {task.isDone ? "✅ Completed" : "⏳ Pending"}
          </span>
        </div>

        <div>
          <button className="btn btn-outline-primary me-2" onClick={handleEdit}>
            <i className="bi bi-pencil"></i>
          </button>

          <button className="btn btn-success" onClick={handleToggle}>
            <i className="bi bi-check-lg"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Task;
