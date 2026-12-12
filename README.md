# HeistDP — House Robber Dynamic Programming Video Game

**Powered By Kapil**

An interactive 2D UI/UX Dynamic Programming video game where learners guide a robber down streets of houses stocked with gold coins, cash bundles, and 24k gold bars—maximizing loot without triggering adjacent house security alarms.

## Features

- **5 Progressive Levels**: Including classic sample challenges (`[5, 3, 4, 11, 2]` and `[6, 7, 1, 3, 8, 2]`) up to 10-house master streets.
- **Visual Houses & Loot**: Architectural SVG houses showing coins, cash stacks, gold bars, security laser locks, and an animated robber character.
- **XP & Placement Readiness Lab**: Earn XP at each level and unlock step-by-step Dynamic Programming (`dp[i] = max(dp[i-1], dp[i-2] + houses[i])`) tables plus interview & placement takeaways.
- **PNG Certificate Export**: High-resolution (`1600x1120`) downloadable PNG certificate stamped with learner name, XP, real-time date & time, and **Powered By Kapil** seal.
- **Light & Dark Themes, Web Audio SFX, Confetti, Log Off & Profile Reset**: Runs 100% client-side with zero backend secrets required.

## Public Deployment (GitHub Pages)

Repository: `https://github.com/sarlayash/House-Robber-Dynamic-Programming-video-game-Powered-By-Kapil.git`

1. Push this codebase to the `main` branch.
2. In GitHub **Settings -> Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` builds with `base: './'` and publishes the static app publicly for everyone.

## Local Development

```bash
npm install
npm run lint
npm run build
```
