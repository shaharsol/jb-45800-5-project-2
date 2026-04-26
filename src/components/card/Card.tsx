import { useState } from 'react';
import Button from '../common/button/Button';
import Slider from '../common/slider/Slider';
import './Card.css';
import type Coin from '../../models/Coin';
import Modal from '../common/modal/Modal';
import type { RootState } from '../../redux/store';
import { useDispatch, useSelector } from 'react-redux';
import coinsService from '../../services/CoinsService';
import { setCoinDetails } from '../../redux/coins-slice';
import type CoinDetails from '../../models/CoinDetails';

interface CardProps {
    cardData: Coin;
    isSelected: boolean;
    onSelectChange: (nameSelected: string, prevSelected: boolean) => void;
}

export default function Card({ cardData, isSelected, onSelectChange }: CardProps) {
    const { id, symbol, name, image } = cardData;
    const [isToggled, setIsToggled] = useState(isSelected);
    const [isModalOpen, setModalOpen] = useState(false);
    // const [modalContent, setModalContent] = useState<CoinDetails | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const dispatch = useDispatch();
    const cache = useSelector((state: RootState) => state.coins.detailsCache[id]);

    const handleMoreInfo = async () => {
        if (isModalOpen) return;

        const isCasheValid = cache && (Date.now() - cache.timestamp < import.meta.env.VITE_COIN_DETAILS_CACHE_DURATION);
        if (!isCasheValid) {
            try {
                setIsLoading(true);
                const data = await coinsService.getCoinDetails(id);
                dispatch(setCoinDetails({
                    id, data: {
                        usd: data.market_data.current_price.usd,
                        eur: data.market_data.current_price.eur,
                        ils: data.market_data.current_price.ils
                    }
                }));
                setIsLoading(false);
            } catch (err) {
                console.log(`Failed to load coin ${id} details`)
                console.log(err);
            } finally {
                setIsLoading(false);
            }
        }
        // setModalContent(cache?.data);
        setModalOpen(true);
    };

    const prices = cache?.data;

    return (
        <div className="Card">
            <div className="header">
                <img src={image} alt={symbol} className="logo" />
                <div className="title-container">
                    <span className="symbol">{symbol}</span>
                    <span className="name">{name}</span>
                </div>
                <Slider isActive={isToggled} onToggle={() => { setIsToggled(!isToggled); onSelectChange(name, isToggled); }} />
            </div>
            <Button label={import.meta.env.VITE_BUTTON_MORE_INFO} css="btn-OK" onClick={handleMoreInfo} />

            <Modal open={isModalOpen} title={import.meta.env.VITE_TITLE_COIN_INFO} primaryButton={{
                text: import.meta.env.VITE_BUTTON_CLOSE_INFO,
                onClick: () => setModalOpen(false)
            }}>
                {isLoading && <p className="notfound">{import.meta.env.VITE_MESSAGE_LOADING}</p>}
                {!isLoading && !prices && <p className="notfound">{import.meta.env.VITE_MESSAGE_COIN_DETAILS_LOADFAILED}</p>}
                {!isLoading && prices && (
                    <div className="coin-details">
                        <p>USD: ${prices.usd}</p>
                        <p>EUR: €{prices.eur}</p>
                        <p>ILS: ₪{prices.ils}</p>
                    </div>
                )}
            </Modal>
        </div>
    );
};