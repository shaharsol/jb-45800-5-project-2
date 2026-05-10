import { useSelector } from 'react-redux';
import './Recommendtions.css';
import type { RootState } from '../../redux/store';
import Card from '../card/Card';

export default function Recommendtions() {
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selected.map(id => state.coins.coins.find(c => c.id === id)).filter((c): c is NonNullable<typeof c> => c !== undefined));

    return (
        <div className="Recommendations">
            {selectedCoins.length === 0 && <p className="notfound">{import.meta.env.VITE_MESSAGE_NO_COINS_SELECTED}</p>}
            <div className="cards-container">
                {selectedCoins.map(c => (<Card key={c.id} cardData={c} mode='recommendations' />))}
            </div></div>
    )
}