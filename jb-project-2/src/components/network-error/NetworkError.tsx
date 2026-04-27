import { BsWifiOff } from "react-icons/bs";

interface networkErrorProps {
  header?: string;
  text?: string;
}

function NetworkError({ text, header }: networkErrorProps) {
  return (
    <div
      className="d-flex flex-column  align-items-center justify-content-center mx-auto w-100 animate-fade-in"
      style={{
        maxWidth: "700px",
        minHeight: "250px",
        background: "rgba(255, 255, 255, 0.02)",

        backdropFilter: "blur(5px)",
      }}
    >
      <div className="mb-4 opacity-50">
        <BsWifiOff size={48} className="text-danger" />
      </div>

      <h3
        className="fw-bold tracking-tight text-uppercase mb-2 font-monospace"
        style={{ fontSize: "1.25rem", letterSpacing: "2px" }}
      >
        {header ? header : "Connection_Lost"}
      </h3>

      <p className="font-monospace text-muted small opacity-75 text-center">
        {text
          ? text
          : "Error 503: Unable to synchronize with blockchain data. Please check your network status."}
      </p>

      <div className="d-flex align-items-center mt-3">
        <div className="error-dot me-2"></div>
        <span className="small font-monospace text-danger opacity-50">
          SYSTEM_ERROR
        </span>
      </div>
    </div>
  );
}

export default NetworkError;
