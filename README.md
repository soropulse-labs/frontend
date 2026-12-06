# SoroPulse Frontend

The SoroPulse dashboard for monitoring Stellar event delivery, investigating failures, and managing recovery workflows.

## Public Stellar testnet traces

Open **Public testnet traces** from the app navigation or visit `/traces`. The archive contains two ticket reservations observed during the October 6, 2026 Stellar testnet smoke test. Anyone can open a trace without signing in. The frontend serves the archive from bundled data.

Example detail path:

```text
/traces/8f4e8a01ac17e8b9905f291b729ee79dca60a2969812c1c6c7056e7b5d1a0227
```

Both deliveries received HTTP 202 from the temporary local receiver. That response confirms acceptance of the request. The processing outcome is unknown because no processing receipt was verified for either delivery. The smoke test cleaned up its temporary records. [Pinned backend smoke-test report](https://github.com/soropulse-labs/backend/blob/d913d696743c5b2663e441adfb305830c21c674c/docs/BUILD_STATUS.md)

## Run locally and verify

With Node.js 22 installed:

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/traces`. On Netlify, the rewrite in `netlify.toml` serves `index.html` for direct detail links so the frontend router can resolve them.

From a separate terminal, install Chromium and run the browser tests:

```sh
npx playwright install chromium --only-shell
npm run test:e2e
```

The test command builds the app and starts Vite Preview. The tests cover navigation to both reservations in fresh browser contexts with API requests blocked, direct detail reloads, the unknown-transaction page, and hash wrapping at 320 pixels. To build without running the browser tests, run `npm run build`.
