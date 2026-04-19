import { useState } from 'react';
import Button from '../common/button/Button';
import Slider from '../common/slider/Slider';
import './Card.css';

interface CardProps {
    symbol: string;
    name: string;
    iconUrl: string;
}

export default function Card({ symbol, name, iconUrl }: CardProps) {
    const [isToggled, setIsToggled] = useState(false);

    return (
        <div className="Card">
            <div className="header">
                <img src={iconUrl} alt={symbol} className="logo" />
                <div className="title-container">
                    <span className="symbol">{symbol}</span>
                    <span className="name">{name}</span>
                </div>
                <Slider isActive={isToggled} onToggle={setIsToggled} />
            </div>
            <Button label="More Info" onClick={() => alert(`${symbol} clicked`)} />
        </div>
    );
};