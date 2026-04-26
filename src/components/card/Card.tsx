import { useState } from 'react';
import Button from '../common/button/Button';
import Slider from '../common/slider/Slider';
import './Card.css';
import type Coin from '../../models/Coin';
import Modal from '../common/modal/Modal';

interface CardProps {
    cardData: Coin;
    isSelected: boolean;
    //onSelectChange: (symbol: string, prevSelected: boolean) => boolean;
    // onInfoClick: (symbol: string) => void;
}

export default function Card({ cardData, isSelected }: CardProps) {
    const [isToggled, setIsToggled] = useState(isSelected);
    const { id, symbol, name, image } = cardData;
    const [isModalOpen, setModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState<React.ReactNode | null>(null);

    const infoClickHandler = () => {
        setModalContent(<p>Symbol: {id}</p>);
        setModalOpen(true);
    };

    return (
        <div className="Card">
            <div className="header">
                <img src={image} alt={symbol} className="logo" />
                <div className="title-container">
                    <span className="symbol">{symbol}</span>
                    <span className="name">{name}</span>
                </div>
                <Slider isActive={isToggled} onToggle={() => setIsToggled(!isToggled)} />
            </div>
            <Button label={import.meta.env.VITE_BUTTON_MORE_INFO} css="btn-OK" onClick={infoClickHandler} />

            <Modal open={isModalOpen} title={import.meta.env.VITE_TITLE_COIN_INFO} primaryButton={{
                text: import.meta.env.VITE_BUTTON_CLOSE_INFO,
                onClick: () => setModalOpen(false)
            }}>
                {modalContent}
            </Modal>
        </div>
    );
};