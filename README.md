# TheStatic.tv DCL SDK - FREE Tier Example

FREE tier example showing visitor tracking and session metrics with [@thestatic-tv/dcl-sdk](https://www.npmjs.com/package/@thestatic-tv/dcl-sdk).

## What This Example Shows

- **Session Status** - Real-time connection indicator (ACTIVE/OFFLINE)
- **Location** - IN SCENE or OUTSIDE, with your position (the SDK's `getSceneBounds` and `isPlayerInBounds`): a visit counts once you step inside the scene's parcels
- **Players** - how many players are in the scene and nearby
- **Session Timer** - Tracks time spent in scene
- **In-Scene Display** - Metrics board updates live
- **On thestatic.tv** - your dashboard's visitor stats for the scene: who is in it now, visits, time and returns, day by day

This is the FREE tier - just tracking, no video or UI features.

## Quick Start

```bash
npm install
npm start
```

The scene works in a local preview right away with a Free demo key (in `DELETE_THIS_DEMO.ts`). A deployed scene needs its own key, which you get at [thestatic.tv/dashboard](https://thestatic.tv/dashboard): the demo key is refused outside a preview.

## Use Your Own Key

1. Get a key at [thestatic.tv/dashboard](https://thestatic.tv/dashboard) (the DCL Scenes tab)
2. Open `src/index.ts` and replace `dcls_YOUR_KEY_HERE` with your key
3. Register the scene's parcel (or its World name) on the dashboard: the SDK signs each visit as the player, and an unregistered scene's visitors are recorded as anonymous
4. Delete `DELETE_THIS_DEMO.ts` (it's just for the demo scene) and its imports at the top of `src/index.ts`, and pass your key to `StaticTVClient` directly

## SDK Tiers

| Tier | Price | Features |
|------|-------|----------|
| **FREE** | $0 | Session tracking, visitor counts - THIS TEMPLATE |
| **STANDARD** | $10/mo | + Video screen, Guide UI, Chat |
| **PRO** | $15/mo | + Admin Panel (with DCL Live Streaming), Scene Panel on thestatic.tv |

## How It Works

That's literally it - 5 lines of code:

```typescript
import { StaticTVClient } from '@thestatic-tv/dcl-sdk'

export function main() {
  const staticTV = new StaticTVClient({
    apiKey: 'dcls_YOUR_KEY_HERE'
  })
}
```

## Project Structure

```
thestatic-dcl-free/
├── src/
│   ├── index.ts              # Your scene entry point (THIS IS ALL YOU NEED)
│   └── DELETE_THIS_DEMO.ts   # Demo visuals - DELETE when using your own key
├── scene.json                # Scene metadata
└── package.json              # Dependencies
```

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Run locally in preview mode |
| `npm run build` | Build for production |
| `npm run deploy` | Deploy to Decentraland |
| `npm run deploy:test` | Deploy to a Decentraland World (needs a World name you own in `scene.json`; none is set) |

## Want More Features?

Check out these other templates:

| Template | Tier | Features |
|----------|------|----------|
| **[Standard](https://github.com/thestatic-tv/thestatic-dcl-standard)** | STANDARD | Video screen, Guide UI, Chat |
| **[Pro](https://github.com/thestatic-tv/thestatic-dcl-pro)** | PRO | Everything in Standard, plus the Admin Panel (with DCL Live Streaming) and the Scene Panel on thestatic.tv |

## Resources

- [Get API Key](https://thestatic.tv/dashboard)
- [SDK on npm](https://www.npmjs.com/package/@thestatic-tv/dcl-sdk)
- [thestatic.tv](https://thestatic.tv)
