import './Button.css';

interface ButtonProps {
  label: string;
  css: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement> | null) => void;
}

export default function Button({ label, css, onClick }: ButtonProps) {
  return (
    <button className={`Button ${css}`} onClick={onClick}>
      {label}
    </button>
  );
}