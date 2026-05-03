class DbService {
    getSelectedCoins(): string[] {
        const coins = localStorage.getItem(`${import.meta.env.VITE_DB_NAME}`);
        return coins ? JSON.parse(coins) : [];
    }
    addSelectedCoin(coinId: string): void {
        const coins = this.getSelectedCoins();
        coins.push(coinId);
        localStorage.setItem(`${import.meta.env.VITE_DB_NAME}`, JSON.stringify(coins));
    }

    removeSelectedCoin(coinId: string): void {
        const coins = this.getSelectedCoins();
        const updatedCoins = coins.filter((coin) => coin !== coinId);
        localStorage.setItem(`${import.meta.env.VITE_DB_NAME}`, JSON.stringify(updatedCoins));
    }
}

const Db = new DbService();
export default Db;