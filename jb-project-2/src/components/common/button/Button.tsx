import "./Button.css";
interface buttonProps {
  currentFunction?: () => void;
  text: string;
  disabled?: boolean;
}
function Button({ disabled, currentFunction, text }: buttonProps) {
  return (
    <div className="d-flex justify-content-center">
      <button
        style={{ maxWidth: "50rem" }}
        disabled={disabled}
        onClick={() => currentFunction?.()}
        className="btn  p-3 mt-3 w-100"
      >
        {text}
      </button>
    </div>
  );
}

export default Button;
