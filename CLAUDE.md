# Twin Bridge City Unleashed • Street Life 11

## Paste this into Claude

Continue my existing Three.js game at https://github.com/officialclepto/tbc-unleashed on main. Read CLAUDE.md and PLAY.md first, inspect git status and git log, then review src.js and tests before editing. Preserve the iPhone build and offline launch. Work in one substantial tested batch. Prioritize smooth pursuit and pedestrian animations, robust vehicle contact and connected Port Huron neighborhoods. Keep free roam, Skyline, parachuting, garage repair, local saves and touch controls working. Run the checks below and tell me what was actually verified. Give me beginner-friendly test steps, a change list and any limitations. Ask before publishing outside this repository. Do not add paid services or commit keys.

## Baseline

- This is the single-player 3D project. Unreal is paused. The 2D Street Legends project is separate.
- Previous Skyfall gameplay commit 15b1bdb7497907e9dede384c951d5fb8b7d24f35. Build record at https://github.com/officialclepto/tbc-unleashed/actions/runs/49421994441. Read the current head for later work.
- Chris confirmed Air Patrol 09 worked well on iPhone. No physical-device results yet for Street Life 11. Android testing is outstanding. Keep graphics on Light by default for phones.
- Source of truth is src.js plus index.html. Never hand-edit the generated game.js. model.js and flight.js embed seven GLBs. Avoid opening the full encoded files in chat. home.webp and logo.webp supply the menu. Native app ID is com.officialclepto.tbcunleashed.
- The project is public. Leave real house numbers, private references, credentials and signing material out. Confirm model and artwork rights before a store release.

## Reproduce the build

Use Node 22. Run each command from the repository root.

    npm ci
    node verify.cjs
    npm run build
    node stage.cjs
    node tests/check.cjs

Open scenario.html in a fresh browser tab with WebGL2. Look for 16 PASS lines. The scenarios run on an isolated page and change runtime state. Do not use that page for playing. Open index.html for regular gameplay. Test touch in landscape and keyboard plus mouse separately. For Wi-Fi testing on Windows use Phone-Test.cmd on a trusted local network with Python 3. Close it afterward.

Commit src.js, regenerated game.js, UI and relevant changes. Bump VERSION once per complete mobile batch. Check .github/workflows/mobile.yml before pushing. The independent iOS fallback workflow can also be started manually. Download artifacts for the intended commit. Android is a debug APK and the IPA requires local signing. Avoid uninstalling an older build without preserving saves. Debug keys may differ across runners.

## Where the systems live

- Look for makePolice, raise, pathTo, chaseTick, clearHeat and recover. Seven persistent units use a parent group to preserve the imported shell orientation. Dispatch changes assignments without teleporting. A stopped unit releases a separate procedural officer. Only uninterrupted officer contact accumulates the 2.4 second arrest timer. A moving car clears it. A 12 second distance timer clears heat.
- contacts separates walkers, handles moving vehicle impacts, and temporarily knocks down civilians and rivals. targetNPC includes both groups. Red markers denote rivals. The animated landmark officer GLBs are separate from the new skinned pursuit officers. Gear uses fictional Neon Pulse and Nova Burst effects. Character animation clips run through animateHero.
- dent reduces condition and driving speed. The shell compresses slightly and smoke appears below 65 percent. Repair checks atShop in the Poplar drive near x -82 and z 54 to 87. Condition is session-only. Local storage keys include tbc08, poplarCar and tbcRiver. Preserve older saves.
- park, launch, airTick, leap and drop handle the flight states. Free flight begins at x -192 z -122. Skyline starts airborne. Automatic opening starts below 30 m or after four seconds. Landing searches for nearby clear ground. The helicopter returns to base. No manual landing or enterable cabin yet.
- Negative z is north. bankEdge, roads, blocked, walls and map must stay synchronized. The new winding western roads and airfield are fictional additions. The second crossing is near x -197. The playable geography mixes a sampled Edison route with compressed artistic landmarks. Add static boxes before the instanced batch flush.

## Next engineering priorities

1. Capture real iPhone and Android frame timings. Test simultaneous touch steering and action input, background and resume, audio, and save persistence. Keep a baseline before increasing detail.
2. Improve officer walking and exiting, traffic yielding, steering recovery around obstacles and pedestrian avoidance. Current collisions are arcade approximations. Traffic follows scripted routes. Foot pursuit uses simple obstacle avoidance and can snag. Civilians use procedural skeletal poses and recover on timers.
3. Add a full district map, route selection and irregular shoreline detail. Keep the west crossing and airfield driveable. Strengthen landing checks around water and rooftops. Current landings may move the player to nearby safe land.
4. Request GLBs with idle, walk, run and fall on the same skeleton, modular storefronts, and clean multi-angle landmark references. Keep crowds inexpensive. Multiplayer and battle royale are future work.

The scenario checks exercise contact, dispatch, arrest gating, damage, garage recovery, flight and landing in a controlled scene. They do not validate every pursuit route, every vehicle angle, long sessions or device performance.

## Street Life 11 changes

Read people.js alongside src.js. This module generates an indexed skinned mesh for each civilian, rival and pursuit officer, with clothing, faces and hair variants. pose drives the skeleton with walking, breathing, turning and reaction poses. The IDs are design seeds. These are stylized procedural people. Individual scanned civilian GLBs are still optional. Retain the inexpensive models as a distance tier if adding higher-detail characters.

populateCars shares the three drivable civilian vehicle models across 12 moving and six parked cars, with tinted materials, turning wheels and basic slowdown. Traffic remains lane scripted. Check device frame timing downtown before adding geometry. Cull range is shorter in Light graphics. Check for clipping at the curbs and watch for vehicles bunching after prolonged stops. The 16 browser checks include four new tests for skeletal characters and vehicle model variety. They do not measure physical phone speed. The previous iPhone result applies to Air Patrol 09.
