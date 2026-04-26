import './Home.css';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { useEffect, useState } from 'react';
import { searchCoins, setCoins } from '../../redux/coins-slice';
import Card from '../card/Card';
import CoinsService from '../../services/CoinsService';
import Modal from '../common/modal/Modal';
import Db from '../../services/Db';

export default function Home() {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isLoaded, setIsLoaded] = useState<boolean>(false)
    const dispatch = useAppDispatch()
    const filteredCoins = useAppSelector(state => state.coins.filteredCoins)

    const [isModalOpen, setModalOpen] = useState(false);
    // const [selectedCoin, setSelectedCoin] = useState<string>('');
    const [selectedCoins, setSelectedCoins] = useState<string[]>([]);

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

    const handleSelectChange = (nameSelected: string, prevSelected: boolean) => {
        setSelectedCoins(Db.getSelectedCoins());
        console.log(selectedCoins);
        if (prevSelected) {
            Db.removeSelectedCoin(nameSelected);
        } else {
            if (selectedCoins.length >= Number(import.meta.env.VITE_MAX_COINS)) {
                setModalOpen(true);
                return;
            }
            Db.addSelectedCoin(nameSelected);
        }
    }

    return (
        <div className="Home">
            <div className="search-bar">
                <input type="text" placeholder="Search coins..." onChange={(e) => dispatch(searchCoins(e.target.value))} />
            </div>
            <div className="cards-container">
                {isLoading && <p className="notfound">{import.meta.env.VITE_MESSAGE_LOADING}</p>}
                {!isLoading && isLoaded && filteredCoins.length === 0 && <p className="notfound">{import.meta.env.VITE_MESSAGE_COINS_NOTFOUND}</p>}
                {!isLoading && !isLoaded && <p className="notfound">{import.meta.env.VITE_MESSAGE_COINS_LOADFAILED}</p>}
                {!isLoading && isLoaded && filteredCoins.map(c => <Card key={c.id} cardData={c} isSelected={false} onSelectChange={handleSelectChange} />)}
            </div>

            {/* TO DO:
            1. Switch.
            - сохранение выбранных монет в localStorage
            - удаление монеты из localStorage при снятии выделения
            - восстановление из localStorage при загрузке страницы
            - окно с предупреждением при попытке выделить более 5 монет
            */}

            <Modal open={isModalOpen}
                title={import.meta.env.VITE_TITLE_MAX_COINS}
                primaryButton={{ text: import.meta.env.VITE_BUTTON_CONFIRM, onClick: () => setModalOpen(false) }}
                secondaryButton={{ text: import.meta.env.VITE_BUTTON_CLOSE, onClick: () => setModalOpen(false) }}>
                <p>{import.meta.env.VITE_MESSAGE_MAX_COINS_EXCEEDED}</p>
                {selectedCoins.map(coin => (
                    <div>
                        <input type="radio" id={coin} name="selectedCoins" value={coin} />
                        <label htmlFor={coin}>{coin}</label>
                    </div>
                ))}
            </Modal>
        </div>
    )
}