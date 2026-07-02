import { useDispatch, useSelector } from "react-redux";
import { filterTask } from "../redux/actions";

function Filter() {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state) => state.filter);

  return (
    <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">
      <button
        className={`btn ${
          currentFilter === "ALL" ? "btn-primary" : "btn-outline-primary"
        }`}
        onClick={() => dispatch(filterTask("ALL"))}
      >
        All
      </button>

      <button
        className={`btn ${
          currentFilter === "NOT_DONE" ? "btn-warning" : "btn-outline-warning"
        }`}
        onClick={() => dispatch(filterTask("NOT_DONE"))}
      >
        Pending
      </button>

      <button
        className={`btn ${
          currentFilter === "DONE" ? "btn-success" : "btn-outline-success"
        }`}
        onClick={() => dispatch(filterTask("DONE"))}
      >
        Completed
      </button>
    </div>
  );
}

export default Filter;
