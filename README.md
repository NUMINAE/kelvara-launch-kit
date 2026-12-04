# Kelvara launch kit

[![tests](https://github.com/NUMINAE/kelvara-launch-kit/actions/workflows/tests.yml/badge.svg)](https://github.com/NUMINAE/kelvara-launch-kit/actions/workflows/tests.yml)

**Kelvara is a concept project by [Numinae](https://numinae.github.io/).** It shows what a Web3 team gets for a token launch: a landing page, a Telegram Mini App, a litepaper and a launch film. It is not a real token or network. Nothing is for sale, every figure is simulated, the Mini App runs on TON testnet only, and the contracts are not audited.

The made-up project: **Kelvara (KVRA)**, a settlement network where robots, vehicles and AI agents pay each other in USDT, in under a second.

<a href="https://numinae.github.io/kelvara-launch-kit/"><img src="ad/kelvara-launch-ad-poster-16x9.png" alt="The Kelvara end card: logo, wordmark and a Presale live, Open in Telegram button"></a>

**[Live site](https://numinae.github.io/kelvara-launch-kit/)** · **[Mini App demo](https://numinae.github.io/kelvara-launch-kit/app/)** · **[Open in Telegram](https://t.me/KelvaraLaunchBot/app)** · **[Litepaper](https://numinae.github.io/kelvara-launch-kit/litepaper.html)** · **[Launch film 16:9](https://github.com/NUMINAE/kelvara-launch-kit/releases/download/launch-film/kelvara-launch-ad-16x9.mp4)** · **[Launch film 9:16](https://github.com/NUMINAE/kelvara-launch-kit/releases/download/launch-film/kelvara-launch-ad-9x16.mp4)**

**The launch date never goes stale.** It starts as 15 Jan 2027. Once that day passes, the site, the litepaper and the Mini App move it to the 15th of the next quarter (15 Apr, 15 Jul, 15 Oct and so on), and every date written on the pages moves with it. The rule is in `src/launch.js`.

## 1. Landing page

`index.html`

- **Hero:** a three.js lattice of machines with payments running along its edges. It turns with the cursor and drifts back as you scroll.
- **Launch figures:** amount raised, participants, settlements and a countdown to the token launch, with a live-looking settlement feed.
- **How it works:** a diagram that follows the scroll.
- **The token:** the holder roles, then an **unlock schedule**. Pick one of the five groups in the donut and its unlock line lights up against the others over 48 months; drag or tap the chart to read any month.
- **Presale calculator:** enter 50 to 10,000 USDT and see the KVRA at 0.08 and a month-by-month unlock (20% at launch, then 10% a month). "Open in Telegram" carries the amount into the Mini App.
- **Roadmap.**
- **Trust:** the two testnet contract addresses with copy buttons and explorer and source links, a status checklist (testnet only, open source, 10 emulator checks pass, not audited, not tried with a live wallet) and a fictional team, labelled as fictional.
- **Launch film:** web-size copies that play in place with sound, 9:16 on phones, with a scene list that jumps to each part.
- **FAQ:** eight short answers, one open at a time.
- **Join:** three steps, with the real Mini App in the Numinae glass edge phone frame.
- A one-page **litepaper** (`litepaper.html`) on a paper sheet, with a Save as PDF button and an A4 print layout, and a **404 page** in the same style.
- No framework, no tracking, self-hosted fonts (Archivo, JetBrains Mono). Script and style links carry a content hash, so a new deploy never pairs with an old cached file.

All unlock terms, prices and figures are simulated for the concept.

## 2. Telegram Mini App

`app/`, bot [@KelvaraLaunchBot](https://t.me/KelvaraLaunchBot)

The flow: connect a wallet, get test USDT, pay, then claim KVRA, with a receipt at each step. There are also screens for your allocation, activity, a staking preview and invites.

- **Demo mode** (the default) needs no wallet. Anyone opening the link can tap through the whole flow. Nothing leaves the screen. It loads about 55 KB of script.
- **Testnet mode** connects a real TON wallet with TON Connect and sends real testnet transactions. Mainnet wallets are refused. The TON libraries (about 800 KB) load only when you switch to it. It has not been tried end to end with a live wallet.
- **Share card:** after a claim, "Share my card" draws a 1080×1350 ticket with the amount, round, price and tier, to share from the phone's share sheet or save.
- **Referral tiers** on the Invite tab: Scout, Relay (3 friends), Node (10) and Fleet (25). They only change the share card. There are no referral rewards.
- Amounts from the landing page calculator arrive as `startapp=amt_N` in Telegram or `?amt=N` in a browser.
- Inside Telegram it uses Telegram's back button and haptics. In a desktop browser it shows in the Numinae glass edge phone frame.

### The testnet contracts

`contracts/kelvara.tact` (Tact):

| Contract | What it does |
|---|---|
| `TestUsdt` | A faucet token, tUSDT (6 decimals). Anyone can mint up to 1,000 per tap. It stands in for USDT, which has no official TON testnet version. |
| `KelvaraSale` | The KVRA token and the presale in one. Records a KVRA allocation when tUSDT arrives (0.08 tUSDT per KVRA) and mints it when the buyer claims. |
| `JettonWallet` | The standard per-holder token wallet, used by both tokens. |

The first faucet tap and the first payment carry the contracts' code, so nothing needs deploying by hand. They are not deployed yet. **These contracts are for testnet only and are not audited.**

`tests/flow.test.ts` sends the exact messages the Mini App builds to a local TON emulator, and checks:

- the full pay-then-claim flow
- a second claim is refused
- claiming without paying is refused
- the faucet cap holds
- a forged payment notice is refused
- overpaying moves nothing

## 3. Launch film

36.5 seconds, 1920×1080 and 1080×1920, 60 fps, with its own score and sound effects. The full-quality masters are on the [launch-film release](https://github.com/NUMINAE/kelvara-launch-kit/releases/tag/launch-film); `ad/web/` holds the smaller copies the landing page plays.

1. The lattice wakes up under "Machines pay machines." and the camera dives into an amber node.
2. That node becomes a drone's charging ring, then whip pans to a charger and a delivery robot, each with a live payment tag.
3. The real Mini App on a 3D phone: pay 250 tUSDT, then claim 3,125 KVRA, with every tap on the beat.
4. The launch figures, then the logo and "Presale live · Open in Telegram".

Every frame is drawn in code (`ad/film/film.js`, a pure function of time) with the same toolkit as the other Numinae ads. The machine shots are Flux 2 stills made in ComfyUI. The phone shows frames captured from the real Mini App. The score is synthesized at 120 bpm (`ad/film/audio/score.py`) and mastered to -14 LUFS.

To render the film again you need the 731 recorded Mini App frames in `ad/film/assets/app-rec/`. They were removed from the repo to keep it light. Record them again with `scripts/record-miniapp.mjs`, which captures the live Mini App frame by frame. The uncompressed sound (mix, music and effects as WAV) is in the [launch-film release](https://github.com/NUMINAE/kelvara-launch-kit/releases/tag/launch-film); the repo keeps a light copy, `ad/film/audio/mix.m4a`, for the preview page.

## Files

```
index.html, assets/        landing page (assets/site.js is built from src/site/)
litepaper.html             the one-page litepaper (assets/litepaper.css)
404.html                   page not found
app/                       Mini App (app/app.js and app/chunks/ are built from src/app/), TON Connect manifest, token metadata
src/site/, src/app/        source for both
assets/phone-frames.css    the Numinae phone frame kit
contracts/                 Tact contracts and their compiled output
tests/flow.test.ts         the pay-then-claim flow on a local TON emulator
ad/                        posters, web copies of the film (ad/web/) and its source (ad/film/)
scripts/                   the Mini App recorder used for the film
style-samples/             the four style directions explored before the build
```

## Build and test

```
npm install
npm run build        # bundles assets/site.js and the app/ modules, stamps file hashes into the pages
npm test             # runs the testnet flow on the emulator
npm run contracts    # recompiles the Tact contracts
```

---

Concept, design and code by [Numinae](https://numinae.github.io/). Message me on Telegram: [@NuminaeStudio](https://t.me/NuminaeStudio).

## Licence

Code is MIT. Names, images, films and sound are all rights reserved. See [LICENSE.md](LICENSE.md).
