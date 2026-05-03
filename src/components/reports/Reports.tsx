import './Reports.css';

export default function Reports() {
    return (
        <div className="Reports">
             <p className="notfound">{import.meta.env.VITE_MESSAGE_NO_COINS_SELECTED}</p>
        </div>
    )
}