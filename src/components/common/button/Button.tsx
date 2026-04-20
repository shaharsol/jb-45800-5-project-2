import './Button.css';

interface ButtonProps {
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement> | null) => void;
}

export default function Button({ label, onClick }: ButtonProps) {
  return (
    <button className="Button" onClick={onClick}>
      {label}
    </button>
  );
}