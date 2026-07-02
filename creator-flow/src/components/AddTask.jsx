import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";
function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim() === "") return;

    const newTask = {
      id: Date.now(),
      description,
      isDone: false,
    };

    dispatch(addTask(newTask));
    setDescription("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="card shadow-lg p-4 mb-4">
      <h3 className="fw-bold mb-3 text-primary">
        <i className="bi bi-lightbulb-fill me-2"></i>
        What's your next masterpiece?
      </h3>

      <p className="text-muted">
        Stay consistent. Every piece of content gets you closer to your goals.
      </p>

      <div className="input-group mt-3">
        <input
          type="text"
          className="form-control"
          placeholder="🎥 Film YouTube vlog..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn btn-primary px-4" onClick={handleAdd}>
          ✨ Add
        </button>
      </div>
    </div>
  );
}

export default AddTask;
