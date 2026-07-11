# Hooper

Submit game film, get an AI-generated workout, complete drills to earn coins,
and spend those coins on a pixel-art avatar in the shop.

## Project structure

```
server/            Express + Prisma (SQLite) API
app/                Expo (React Native) mobile app
tools/asset-gen/    Script that procedurally draws the pixel-art avatar layers
shared/             Data shared between server and asset-gen (shop catalog)
ios/                "Hoop With Intention" - a native SwiftUI iOS app (Xcode project)
```

## Hoop With Intention (native iOS app)

`ios/HoopWithIntention` is a standalone SwiftUI/MVVM iOS app implementing the
same core loop (submit film → AI analysis → prescribed drills → coins →
avatar shop) with a dark/purple design system, mock AI analysis, and local
persistence. Open `ios/HoopWithIntention/HoopWithIntention.xcodeproj` in
Xcode 16+ and run on an iOS 17+ simulator. See `ios/HoopWithIntention/README.md`
for details.

## How it fits together

1. A player submits a short clip of their game film along with a focus area
   (shooting, ballhandling, conditioning, defense, athleticism).
2. `POST /films` on the server runs it through `generateWorkout()`
   (`server/src/lib/drillBank.ts`) and creates a `Workout` with a handful of
   drills. This is a stand-in for a real film-analysis model — swap that
   function for a real vision/video pipeline later without touching anything
   else (coins, shop, avatar all already work end-to-end).
3. Completing a drill in the app calls `POST /workouts/drills/:id/complete`,
   which credits coins to the player.
4. Coins are spent in the shop (`GET/POST /shop`) on shirts, shorts, shoes,
   and hats, which can be equipped (`POST /avatar/equip`) onto a layered
   pixel-art avatar rendered by `app/src/components/AvatarView.tsx`.

## Running the backend

```
cd server
cp .env.example .env
npm install
npx prisma migrate dev   # creates dev.db and applies the schema
npm run seed             # loads the shop catalog from shared/shopCatalog.json
npm run dev              # starts the API on http://localhost:4000
```

## Running the app

```
cd app
npm install
npm run start            # opens Expo dev tools; press i / a / w for iOS/Android/web
```

The app talks to `http://localhost:4000` by default (`10.0.2.2` on the
Android emulator, since it can't reach the host's `localhost`). If you're
testing on a physical device, set `EXPO_PUBLIC_API_URL` to your machine's
LAN address, e.g.:

```
EXPO_PUBLIC_API_URL=http://192.168.1.20:4000 npm run start
```

## Regenerating avatar assets

The avatar sprites in `app/assets/avatar/` are drawn procedurally, not hand
authored. To add a new shop item, add its slug/slot/price to
`shared/shopCatalog.json`, add a matching draw call in
`tools/asset-gen/generate.js`, then:

```
cd tools/asset-gen
npm install
npm run generate
```

This writes/overwrites PNGs into `app/assets/avatar/`. New assetKeys also
need a `require(...)` entry added to `app/src/components/avatarAssets.ts`
(React Native needs static `require()` calls to bundle images).
