import './Home.css';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { useEffect, useState } from 'react';
import { searchCoins, setCoins } from '../../redux/coins-slice';
import Card from '../card/Card';
import CoinsService from '../../services/CoinsService';
import Modal from '../common/modal/Modal';
import Button from '../common/button/Button';

export default function Home() {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isLoaded, setIsLoaded] = useState<boolean>(false)
    const dispatch = useAppDispatch()
    const filteredCoins = useAppSelector(state => state.coins.filteredCoins)

    const [isModalOpen, setModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState<React.ReactNode | null>(null);

    useEffect(() => {
        (async () => {
            try {
                setIsLoading(true);
                const data = await CoinsService.getCoins();
                dispatch(setCoins(data));
                setIsLoaded(true);
            } catch (err) {
                setIsLoaded(false);
                setIsLoading(false);
            } finally {
                setIsLoading(false);
            }
        }
        )();
    }, [dispatch]);
    const handleInfoClick = (symbol: string) => {
        setModalContent(<p>Symbol: {symbol}</p>);
        setModalOpen(true);
    };

    return (
        <div className="Home">
            <div className="search-bar">
                <input type="text" placeholder="Search coins..." onChange={(e) => dispatch(searchCoins(e.target.value))} />
            </div>
            <div className="cards-container">
                {isLoading && <p className="notfound">{import.meta.env.VITE_MESSAGE_LOADING}</p>}
                {!isLoading && isLoaded && filteredCoins.length === 0 && <p className="notfound">{import.meta.env.VITE_MESSAGE_COINS_NOTFOUND}</p>}
                {!isLoading && !isLoaded && <p className="notfound">{import.meta.env.VITE_MESSAGE_COINS_LOADFAILED}</p>}
                {!isLoading && isLoaded && filteredCoins.map(c => <Card key={c.id} symbol={c.symbol} name={c.name} iconUrl={c.image} isSelected={false} onInfoClick={handleInfoClick} />)}
            </div>

            <Modal open={isModalOpen} >
                <h2>{import.meta.env.VITE_TITLE_COIN_INFO}</h2>
                {modalContent}
                <Button label={import.meta.env.VITE_BUTTON_CLOSE_INFO} css="btn-Close" onClick={() => setModalOpen(false)} />
            </Modal>
        </div>
    )
}