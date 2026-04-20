class DbService {
    getSelectedCoins(): string[] {
        const coins = localStorage.getItem(`${import.meta.env.VITE_SELECTED_COINS}`);
        return coins ? JSON.parse(coins) : [];
    }
    addSelectedCoin(symbol: string): void {
        localStorage.setItem(`${import.meta.env.VITE_SELECTED_COINS}`, JSON.stringify(symbol));
    }

    removeSelectedCoin(symbol: string): void {
        const coins = this.getSelectedCoins();
        const updatedCoins = coins.filter((coin) => coin !== symbol);
        localStorage.setItem(`${import.meta.env.VITE_SELECTED_COINS}`, JSON.stringify(updatedCoins));
    }
}

const Db = new DbService();
export default Db;