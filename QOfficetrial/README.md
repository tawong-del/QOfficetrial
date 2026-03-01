# Transfer funds on Qmobile – Web prototype

Front-end prototype for the Transfer funds on Qmobile flow, with balance values and a transfer form.

## Run locally

1. Install dependencies (requires [Node.js](https://nodejs.org/)):
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm start
   ```
3. Open [http://localhost:3000](http://localhost:3000).

## What’s included

- **Balance display:** Available balance and Pending balance (mock state in `src/pages/TransferFundsPage.js`). Replace `useState` with `useEffect` + API when ready.
- **Transfer form:** From account, To account, Amount, and Transfer button. Submitting updates mock balances for demo purposes.
- **Styling:** Global and component CSS; adjust colors and layout in `src/pages/TransferFundsPage.css` to match your Figma screenshot.

## Design reference

Figma: [Transfer funds on Qmobile](https://www.figma.com/design/JSS1QzZ6SaQAycrASluBrU/Transfer-funds-on-Qmobile?node-id=2624-8204). Refine layout and balance placement from the design as needed.
