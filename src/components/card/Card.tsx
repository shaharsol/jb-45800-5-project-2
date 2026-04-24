import { useState } from 'react';
import Button from '../common/button/Button';
import Slider from '../common/slider/Slider';
import './Card.css';

interface CardProps {
    symbol: string;
    name: string;
    iconUrl: string;
    isSelected: boolean;
    //onSelectChange: (symbol: string, prevSelected: boolean) => boolean;
    // onInfoClick: (symbol: string, e) => void;
}

export default function Card({ symbol, name, iconUrl, isSelected }: CardProps) {
    const [isToggled, setIsToggled] = useState(isSelected);

    return (
        <div className="Card">
            <div className="header">
                <img src={iconUrl} alt={symbol} className="logo" />
                <div className="title-container">
                    <span className="symbol">{symbol}</span>
                    <span className="name">{name}</span>
                </div>
                <Slider isActive={isToggled} onToggle={() => setIsToggled(!isToggled)} />
            </div>
            <Button label={import.meta.env.VITE_BUTTON_MORE_INFO} css="btn-OK" onClick={(e) => alert(`Symbol: ${symbol}\n Top: ${e?.currentTarget.getBoundingClientRect().top}\n Left: ${e?.currentTarget.getBoundingClientRect().left}`)} />
        </div>
    );
};