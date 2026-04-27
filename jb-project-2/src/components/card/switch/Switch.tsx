import { FormCheck } from "react-bootstrap";
import "./Switch.css";
interface SwitchProps {
  id: string;
  addToFollow: () => void;
  checked: boolean;
}
function Switch({ id, addToFollow, checked }: SwitchProps) {
  return (
    <div className="ms-auto">
      {" "}
      <FormCheck
        onChange={() => addToFollow()}
        id={id}
        className="Switches"
        checked={checked}
        type="switch"
      />
    </div>
  );
}

export default Switch;
