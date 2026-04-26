import './Home.css';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { useEffect, useState } from 'react';
import { searchCoins, setCoins } from '../../redux/coins-slice';
import Card from '../card/Card';
import CoinsService from '../../services/CoinsService';
import Modal from '../common/modal/Modal';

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

    const handleSelectChange = (nameSelected: string, prevSelected: boolean) => {
        // TO DO: add/remove from localStorage, check max coins limit, show modal if limit exceeded
        console.log(`Selected ${nameSelected}, previously selected: ${prevSelected}`);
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
            - окно с предупреждением при попытке выделить более 5 монет */}

            <Modal open={isModalOpen} title={import.meta.env.VITE_TITLE_MAX_COINS} primaryButton={{ text: import.meta.env.VITE_BUTTON_CONFIRM, onClick: () => setModalOpen(false) }}>
                {modalContent}
            </Modal>
        </div>
    )
}