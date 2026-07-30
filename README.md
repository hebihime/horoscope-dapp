# $HORO Daily

A daily horoscope dApp on Sui testnet. Connect a Sui wallet, pick your zodiac sign, read today's horoscope, and claim daily $HORO tokens on-chain — with a weekly progress tracker for keeping your claim streak going.

**Tech stack:** React 18 + Vite, Tailwind CSS, Sui (`@mysten/dapp-kit`, `@mysten/sui`), TanStack Query, anime.js.

## How it works

- Wallet connection and transactions run against **Sui testnet** via `@mysten/dapp-kit`.
- Daily claims call a Move contract (`horo` module: `claim_daily_reward`, `has_claimed_today`, `get_weekly_progress`). The Move package itself is not part of this repo — the frontend references a deployed package by ID.
- Horoscope text is fetched from an external horoscope API, proxied through Vite's dev server under `/api`.
- UI is translated into English, Spanish, Chinese, Russian, French, and Portuguese.

## Setup

Requires Node.js and a Sui wallet browser extension (in testnet mode, with some testnet SUI for gas — the app links to the faucet).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file with the IDs of the deployed Move package and its shared objects:

   ```
   VITE_PACKAGE_ID=0x...
   VITE_TREASURY_ID=0x...
   VITE_CLAIMS_ID=0x...
   VITE_PROGRESS_REGISTRY_ID=0x...
   VITE_ADMIN_CAP_ID=0x...
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start Vite dev server    |
| `npm run build`   | Production build         |
| `npm run preview` | Preview the built app    |
