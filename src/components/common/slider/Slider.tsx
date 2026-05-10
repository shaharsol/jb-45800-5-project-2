import './Slider.css';

interface SliderProps {
    isActive: boolean;
    onToggle: () => void;
}

export default function Slider({ isActive, onToggle }: SliderProps) {
    return (
        <div
            className={`Slider ${isActive ? 'active' : ''}`}
            onClick={onToggle}
        >
            <div className="thumb" />
        </div>
    )
}