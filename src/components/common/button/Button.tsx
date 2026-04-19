import './Button.css';

interface ButtonProps {
  label: string;
  onClick: () => void;
}

export default function Button({ label, onClick }: ButtonProps) {
  return (
    <button className="Button" onClick={onClick}>
      {label}
    </button>
  );
}