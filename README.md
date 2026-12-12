# HeistDP — House Robber Dynamic Programming Video Game

**Powered By Kapil**

An interactive, offline-playable 2D UI/UX Dynamic Programming video game & installable mobile PWA where learners guide a robber down streets of houses stocked with gold coins, cash bundles, and 24k gold bars—maximizing loot without triggering adjacent house security alarms.

## Features

- **5 Progressive Levels**: Including classic sample challenges (`[5, 3, 4, 11, 2]` and `[6, 7, 1, 3, 8, 2]`) up to 10-house master streets.
- **Mobile App (PWA) & Full Offline Play**: Install directly on Android, iOS, or Desktop via the in-app **Install App** button. Works 100% offline with cached assets and local save state.
- **Responsive Zero-Cropping Mobile UI**: Adaptive street grid on phones/tablets and panoramic street view on desktop, with 44px+ touch targets and zero input zoom glitches.
- **XP & Placement Readiness Lab**: Earn XP at each level and unlock step-by-step Dynamic Programming (`dp[i] = max(dp[i-1], dp[i-2] + houses[i])`) tables plus interview & placement takeaways.
- **PNG Certificate Export**: High-resolution (`1600x1120`) downloadable PNG certificate stamped with learner name, XP, real-time date & time, and **Powered By Kapil** seal.

## Public Deployment (GitHub Pages)

Repository: `https://github.com/sarlayash/House-Robber-Dynamic-Programming-video-game-Powered-By-Kapil.git`

1. In your GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (required once on a new repository).
3. Push to the `main` branch. The included `.github/workflows/deploy.yml` builds with Node 22 and `base: './'`, then deploys publicly to GitHub Pages.

## Local Development

```bash
npm install
npm run lint
npm run build
```
