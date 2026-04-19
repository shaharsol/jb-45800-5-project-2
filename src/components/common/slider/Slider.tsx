import './Slider.css';

interface SliderProps {
    isActive: boolean;
    onToggle: (state: boolean) => void;
}

export default function Slider({ isActive, onToggle }: SliderProps) {
    return (
        <div
            className={`Slider ${isActive ? 'active' : ''}`}
            onClick={() => onToggle(!isActive)}
        >
            <div className="thumb" />
        </div>
    )
}