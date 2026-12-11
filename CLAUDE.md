# CLAUDE.md: TheStatic.tv FREE tier template

Notes for an AI assistant (or you) working in a clone of this template. The README is the full walkthrough.

## What this is

A starter Decentraland scene (SDK 7) connected to [thestatic.tv](https://thestatic.tv) through the [`@thestatic-tv/dcl-sdk`](https://www.npmjs.com/package/@thestatic-tv/dcl-sdk) package on its FREE tier: visitor tracking and session metrics (the demo's board shows the session's status and time, IN SCENE or OUTSIDE with your position, and the players in and near the scene; a visit counts once the visitor steps inside), and on thestatic.tv the dashboard's visitor stats for the scene. No video, guide or chat; those come with the Standard and Pro templates (below).

## Files

- `src/index.ts`: the scene's entry point. Creating a `StaticTVClient` with your key is all the SDK needs.
- `src/DELETE_THIS_DEMO.ts`: a demo key and the demo visuals (floor, signs, metrics board). When you use your own key, delete it and its imports at the top of `index.ts`, and pass your key to `StaticTVClient` directly.
- `scene.json`: parcels, spawn point, title. `package.json`: the SDK and Decentraland's tools.
- Code style: the Prettier settings in `package.json` (no semicolons, single quotes).

## Run it

```bash
npm install
npm start              # local preview; the demo key works until you add yours
npm run build          # production build
npm run deploy         # deploy to Decentraland
```

## Your key

1. Get a key at [thestatic.tv/dashboard](https://thestatic.tv/dashboard) (the DCL Scenes tab). Every key starts with `dcls_`; its tier is set on the key, not by the prefix.
2. Put it in `src/index.ts` in place of `dcls_YOUR_KEY_HERE`.
3. Register the scene's parcel (or its World name) on the dashboard. The SDK signs each visit as the player, and thestatic.tv checks it came from the scene deployed where you registered it; an unregistered scene's visitors are recorded as anonymous.

## Deploy

- `npm run deploy` publishes to the parcels in `scene.json` (`0,0` here). Set them to land you own or may deploy to first.
- `npm run deploy:test` deploys to Decentraland Worlds instead, and needs a World name you own in `scene.json` (`"worldConfiguration": { "name": "yourname.dcl.eth" }`). The template sets none.

## SDK docs

The SDK's README is its documentation: on its npm page, https://www.npmjs.com/package/@thestatic-tv/dcl-sdk, and after `npm install` at `node_modules/@thestatic-tv/dcl-sdk/README.md` (its types in `dist/index.d.ts` beside it). Tiers and pricing: [thestatic.tv/info](https://thestatic.tv/info).

## Other tiers

| Template | Adds |
|---|---|
| [Standard](https://github.com/thestatic-tv/thestatic-dcl-standard) | Video screen, Guide UI, Chat |
| [Pro](https://github.com/thestatic-tv/thestatic-dcl-pro) | Everything in Standard, plus the in-scene Admin Panel (with Decentraland's Live Streaming, DCL STREAM) and the Scene Panel on thestatic.tv |
