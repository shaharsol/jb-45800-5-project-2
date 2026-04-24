import './Home.css';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { useEffect, useState } from 'react';
import { searchCoins, setCoins } from '../../redux/coins-slice';
import Card from '../card/Card';
import CoinsService from '../../services/CoinsService';

export default function Home() {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isLoaded, setIsLoaded] = useState<boolean>(false)
    const dispatch = useAppDispatch()
    const filteredCoins = useAppSelector(state => state.coins.filteredCoins)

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

    return (
        <div className="Home">
            <div className="search-bar">
                <input type="text" placeholder="Search coins..." onChange={(e) => dispatch(searchCoins(e.target.value))} />
            </div>
            <div className="cards-container">
                {isLoading && <p className="notfound">{import.meta.env.VITE_MESSAGE_LOADING}</p>}
                {!isLoading && isLoaded && filteredCoins.length === 0 && <p className="notfound">{import.meta.env.VITE_MESSAGE_COINS_NOTFOUND}</p>}
                {!isLoading && !isLoaded && <p className="notfound">{import.meta.env.VITE_MESSAGE_COINS_LOADFAILED}</p>}
                {!isLoading && isLoaded && filteredCoins.map(c => <Card key={c.id} symbol={c.symbol} name={c.name} iconUrl={c.image} isSelected={false} onSelectChange={() => false} />)}
            </div>
        </div>
    )
}