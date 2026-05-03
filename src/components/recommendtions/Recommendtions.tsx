import './Recommendtions.css';

export default function Recommendtions() {
    return (
        <div className="Recommendations">
            <p className="notfound">{import.meta.env.VITE_MESSAGE_NO_COINS_SELECTED}</p>
        </div>
    )
}