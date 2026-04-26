import { useNavigate } from "react-router-dom";
import { BsPlusCircle } from "react-icons/bs";

function ChooseMsg() {
  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center w-100 py-5">
      <div
        className="text-center p-5 animate-fade-in"
        style={{
          background: "rgba(255, 255, 255, 0.02)",
          border: "1px dashed rgba(255, 255, 255, 0.15)",
          borderRadius: "24px",
          maxWidth: "500px",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="mb-4 opacity-50">
          <BsPlusCircle size={60} className="text-warning" />
        </div>

        <h4
          className="fw-bold tracking-tight font-monospace text-uppercase mb-3"
          style={{ letterSpacing: "2px" }}
        >
          Portfolio_Empty
        </h4>

        <p className="text-muted small font-monospace mb-4 opacity-75">
          No assets selected for monitoring. Start building your ledger to get
          AI-driven insights.
        </p>

        <button
          onClick={() => navigate("/home")}
          className="btn btn-warning fw-bold px-5 py-3 text-uppercase font-monospace"
          style={{
            borderRadius: "12px",
            letterSpacing: "1px",
            boxShadow: "0 4px 15px rgba(13, 202, 240, 0.2)",
          }}
        >
          {">"} INITIALIZE_SELECTION
        </button>
      </div>
    </div>
  );
}

export default ChooseMsg;
