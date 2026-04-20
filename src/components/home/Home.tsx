import './Home.css';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { useEffect, useState } from 'react';
import { searchCoins, setCoins } from '../../redux/coins-Slice';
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
                {isLoading && <p className="notfound">Loading coins...</p>}
                {!isLoading && isLoaded && filteredCoins.length === 0 && <p className="notfound">No coins found</p>}
                {!isLoading && !isLoaded && <p className="notfound">Failed to load coins</p>}
                {!isLoading && isLoaded && filteredCoins.map(c => <Card key={c.id} symbol={c.symbol} name={c.name} iconUrl={c.image} isSelected={false} />)}
            </div>
        </div>
    )
}