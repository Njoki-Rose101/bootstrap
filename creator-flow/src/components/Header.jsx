import { useSelector } from "react-redux";

function Header() {
  const tasks = useSelector((state) => state.tasks);

  const total = tasks.length;
  const completed = tasks.filter((task) => task.isDone).length;
  const pending = total - completed;

  return (
    <div
      className="text-white p-5 rounded-4 shadow-lg mb-4"
      style={{
        background: "linear-gradient(135deg, #7C3AED, #EC4899)",
      }}
    >
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          <i className="bi bi-camera-reels-fill me-2"></i>
          CreatorFlow
        </h1>

        <p className="lead mb-0">
          Helping creators stay organized, consistent, and productive.
        </p>
      </div>

      <div className="row text-center g-3">
        <div className="col-md-4">
          <div className="bg-white text-dark rounded-4 p-4 shadow h-100">
            <i className="bi bi-list-check fs-1 text-primary"></i>
            <h5 className="mt-3 fw-bold">Total Tasks</h5>
            <h2 className="fw-bold">{total}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="bg-white text-dark rounded-4 p-4 shadow h-100">
            <i className="bi bi-hourglass-split fs-1 text-warning"></i>
            <h5 className="mt-3 fw-bold">Pending</h5>
            <h2 className="fw-bold">{pending}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="bg-white text-dark rounded-4 p-4 shadow h-100">
            <i className="bi bi-check-circle-fill fs-1 text-success"></i>
            <h5 className="mt-3 fw-bold">Completed</h5>
            <h2 className="fw-bold">{completed}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
