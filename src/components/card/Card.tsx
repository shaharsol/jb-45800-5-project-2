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
import { toggleCoin } from '../../redux/selected-coins-slice';
import aiService from '../../services/AiService';


type CardMode = 'home' | 'recommendations';

interface CardProps {
    cardData: Coin;
    mode: CardMode;
}

export default function Card({ cardData, mode }: CardProps) {
    const { id, symbol, name, image } = cardData;
    const [isModalOpen, setModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const dispatch = useDispatch();
    const cache = useSelector((state: RootState) => state.coins.detailsCache[id]);
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selected);
    const [recommendation, setRecommendation] = useState('');
    const [explanation, setExplanation] = useState('');

    const handleMoreInfo = async () => {
        if (isModalOpen && (mode !== 'home')) return;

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
            } catch (err) {
                console.log(`Failed to load coin ${id} details`)
                console.log(err);
            } finally {
                setIsLoading(false);
            }
        }
        setModalOpen(true);
    };
    const prices = cache?.data;

    const handleGetRecommendations = async () => {
        if (isModalOpen && (mode !== 'recommendations')) return;

        try {
            setIsLoading(true);
            const aiRecommendation = await aiService.getRecommendation(id);
            setRecommendation(aiRecommendation.recommendation);
            setExplanation(aiRecommendation.explanation);
        } catch (err) {
            setRecommendation('');
            setExplanation('');
            console.log(`Failed to load AI recommendations for coin ${id}`)
            console.log(err);
        } finally {
            setIsLoading(false);
        }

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
                {(mode === 'home') && (
                    <Slider isActive={selectedCoins.includes(id)}
                        onToggle={() => { dispatch(toggleCoin(id)) }} />
                )}
            </div>
            {(mode === 'home') && (
                <Button label={import.meta.env.VITE_BUTTON_MORE_INFO} css="btn-OK" onClick={handleMoreInfo} />
            )}
            {(mode === 'recommendations') && (
                <Button label={import.meta.env.VITE_BUTTON_GET_RECOMMENDATIONS} css="btn-OK" onClick={handleGetRecommendations} />
            )}

            <Modal open={isModalOpen && (mode === 'home')} title={import.meta.env.VITE_TITLE_COIN_INFO} primaryButton={{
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

            <Modal open={isModalOpen && (mode === 'recommendations')} title={import.meta.env.VITE_TITLE_AI_RECOMMENDATIONS} primaryButton={{
                text: import.meta.env.VITE_BUTTON_CLOSE_RECOMMENDATIONS,
                onClick: () => setModalOpen(false)
            }}>
                {isLoading && <p className="notfound">{import.meta.env.VITE_MESSAGE_LOADING}</p>}
                {!isLoading && !recommendation && <p className="notfound">{import.meta.env.VITE_MESSAGE_AI_RECOMMENDATIONS_LOADFAILED}</p>}
                {!isLoading && recommendation && (<div className="ai-recommendation">
                    <p><strong>Recommendation</strong></p>
                    <p>{recommendation}</p>
                    <p><strong>Explanation</strong></p>
                    <p>{explanation}</p>
                </div>)}
            </Modal>
        </div>
    );
};