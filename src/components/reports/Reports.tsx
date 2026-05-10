import { useDispatch, useSelector } from 'react-redux';
import ChartComponent from '../common/chart/Chart';
import './Reports.css';
import type { RootState } from '../../redux/store';
import { useEffect, useState } from 'react';
import { addPrices, clearPrices } from '../../redux/reports-slice';
import CryptoCompareService from '../../services/CryptoCompareService';


export default function Reports() {
    const dispatch = useDispatch();
    const symbols = useSelector(
        (state: RootState) => state.selectedCoins.selected.map(
            (id) => state.coins.coins.find(c => c.id === id)?.symbol.toUpperCase()
        ).filter((x): x is string => typeof x === 'string') // filter -> async loading guard. (...) -> typeGruard to avoid undefined and null for TS 
    );
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isLoaded, setIsLoaded] = useState<boolean>(false)
    const prices = useSelector((state: RootState) => state.reports.prices);

    useEffect(() => {
        if (symbols.length === 0) return;

        dispatch(clearPrices());

        const interval = setInterval(async () => {
            try {
                setIsLoading(true)
                const data = await CryptoCompareService.getPrices(symbols);
                const normalized = Object.entries(data).reduce<Record<string, number>>((acc, [symbol, value]) => {
                    acc[symbol] = value.USD;
                    return acc;
                }, {});

                dispatch(addPrices(normalized));
                setIsLoaded(true)
            } catch (e) {
                setIsLoading(false)
                setIsLoaded(false)
            } finally {
                setIsLoading(false)
            }
        }, import.meta.env.VITE_REPORT_UPDATE_TIME);

        return () => clearInterval(interval);
    }, [symbols.join(','), dispatch]);

    return (
        <div className="Reports">
            {isLoading && <p className="notfound">{import.meta.env.VITE_MESSAGE_LOADING}</p>}
            {!isLoading && !isLoaded && symbols.length === 0 && <p className="notfound">{import.meta.env.VITE_MESSAGE_NO_COINS_SELECTED}</p>}
            {!isLoading && !isLoaded && <p className="notfound">{import.meta.env.VITE_MESSAGE_CRYPTO_DATA_LOADFAILED}</p>}

            {!isLoading && isLoaded && <ChartComponent data={prices} title={`${symbols} to USD`} />}
        </div>
    );
}