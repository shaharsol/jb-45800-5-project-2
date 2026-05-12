# Cryptonite

Cryptocurrency dashboard that tracks the top 100 coins by market cap, featuring real-time price charts and AI-powered buy/sell recommendations.

## GitHub Repository

[https://github.com/omri-abu-daula/cryptonite](https://github.com/omri-abu-daula/cryptonite)

## Live Demo

_URL will be added after deployment._

## Features

- **Browse & Search** — View the top 100 cryptocurrencies from CoinGecko. Filter instantly by symbol or name (case-insensitive, local-only — no extra API calls).
- **More Info Modal** — Click any card to see live USD / EUR / ILS prices in a proper blocking modal. Results are cached for 2 minutes to avoid redundant requests.
- **Coin Selection** — Toggle up to 5 coins for your personal dashboard. Selections persist in `localStorage` across sessions. Attempting a 6th coin opens a swap dialog.
- **Real-Time Reports** — A live chart that polls CryptoCompare every second with a single request for all selected symbols. Interval is properly cleaned up on navigation.
- **AI Recommendations** — Get structured buy / don't buy / neutral verdicts from OpenAI GPT for each selected coin, based on real market data (price, market cap, volume, multi-period changes).
- **Responsive UI** — Dark crypto-themed design with sticky navbar, smooth transitions, and mobile-friendly grid layout.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI | React 19, TypeScript |
| Build | Vite 8 |
| State | Redux Toolkit, React-Redux |
| Routing | React Router v7 |
| Charts | Recharts |
| HTTP | Axios |

## APIs Used

| API | Purpose |
|-----|---------|
| [CoinGecko](https://www.coingecko.com/en/api) | Market list, coin details, market data |
| [CryptoCompare](https://min-api.cryptocompare.com/) | Real-time multi-symbol price polling |
| [OpenAI](https://platform.openai.com/) | AI-powered investment recommendations |

## Getting Started

```bash
git clone https://github.com/omri-abu-daula/cryptonite.git
cd cryptonite
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## AI API Key

The app requires an OpenAI API key for the Recommendations page.

1. Navigate to the **AI Recommendations** page.
2. Click **Set OpenAI API Key**.
3. Paste your key (starts with `sk-…`) and click **Save Key**.
4. The key is stored in your browser's `localStorage` only — it is **never** committed to source control or sent anywhere other than OpenAI's API.
5. You can **change** or **delete** the key at any time from the same page.

> **Important:** API keys are never hardcoded in the source code. Each user provides their own key at runtime.

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── CoinCard/       # Individual coin card with toggle
│   ├── CoinSwitch/     # Switch scaffold (reserved)
│   ├── HeroBanner/     # Landing hero banner
│   ├── MaxCoinsDialog/ # Blocking 5-coin limit dialog
│   ├── MoreInfoPanel/  # Price details modal (USD/EUR/ILS)
│   ├── Navbar/         # Sticky nav with route links
│   └── SearchBox/      # Real-time search input
├── pages/              # Route-level page components
│   ├── Home.tsx        # 100-coin grid + search + modals
│   ├── Reports.tsx     # Live chart (CryptoCompare)
│   ├── Recommendations.tsx  # AI verdicts (OpenAI)
│   └── About.tsx       # Project & developer info
├── services/           # API service modules
│   ├── coinGeckoService.ts
│   ├── cryptoCompareService.ts
│   └── llmService.ts
├── store/              # Redux Toolkit store + slices
│   ├── index.ts
│   ├── hooks.ts
│   └── slices/
├── types/              # Shared TypeScript interfaces
└── App.tsx             # Root with Provider + Router
```

## Author

**Omri Abu Daula** — John Bryce Full-Stack Development Programme
