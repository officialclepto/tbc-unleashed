# Twin Bridge City Unleashed • River Lights 16

Choose **Night Shift · Downtown** to start under the lights at Sperry’s. Look for **16 • RIVER LIGHTS** on the menu to verify the installation.

![Downtown](screens/cinema16.jpg)

[McMorran preview](screens/arena16.jpg) · [Poplar preview](screens/home16.jpg) · [Controls and challenge](PLAY.md) · [Phone builds](https://github.com/officialclepto/tbc-unleashed/releases/tag/v16.0)

# Twin Bridge City Unleashed • Riverfront 15

[Model and photo list](ASSETS.md) · [Game map](screens/map15.jpg) · [Street reference](screens/survey15.jpg)

![Poplar on a simulated landscape phone](screens/start15.jpg)

Start with **Story & jobs → Dead air**. See [player guide](PLAY.md), [developer handoff](CLAUDE.md) and [phone builds](https://github.com/officialclepto/tbc-unleashed/releases/latest).


## Play on Windows
Extract ALL files. Open index.html with Chrome or Edge. No installer or internet required.
Try Coast Run first, or pick Free roam or River Run. Press E beside the car, then hold W to drive.
WASD move or steer, S brakes then reverses. Hold left mouse and drag to turn the camera.
Shift sprint, Space jump or brake, E enter or exit while stopped, V camera, R reset the run.
Escape pauses. Use the second menu button to switch modes. Graphics toggles Light / High.
In River Run, drive through eight gold hoops in order. Look for the gold arrow. The clock
runs while driving. Your best time saves locally if the browser permits storage.
Gamepad with standard mapping: sticks move/look, bottom face button jump/brake,
left face button enter/exit, right face button sprint, top face button camera, Start pause.

## Try on your phone without publishing
Use only a trusted home Wi-Fi network. On your Windows PC double-click Phone-Test.cmd.
It uses the Python inside your existing UE 5.7 installation or Windows Python 3.
If asked, allow Python through the firewall on private networks only. The window
shows one or more addresses. Connect your iPhone or Android to the same Wi-Fi.
Type the address including http:// and :8123 into Safari or Chrome. If several
addresses appear, try the Wi-Fi adapter's IPv4 address. Rotate to landscape.
Keep the window open. Anyone on that network who can reach the address can
download the game assets. Close the command window to stop sharing.
If the page won't load, check guest network isolation, VPN and firewall settings.
No Apple account or app install needed. This is a browser test, not an IPA or APK.

Left circle moves or steers. Push it up for throttle, down for reverse.
Drag on open space to look. Hold Sprint while moving. Use the pause button to change quality.

## Development
Only edit src.js, not game.js. Run npm ci and npm run build after changes.
The prebuilt game is included. To use GitHub, create a private repository and commit
these files except node_modules. Do not publish assets without confirming all rights.
The model is embedded as a base64 GLB in model.js for offline file loading.
No Unreal sample assets or project files are required. Browser progress is separate.
This district is fictionalized. The bridge is scenery. Buildings are closed.
No online services or Unreal save imports in this version.

## Poplar
Free roam opens on the driveway. G or Next car cycles the four uploaded vehicles
when stopped on the driveway or inside the bay. The last choice saves in browser
storage when available. Face the street and hold W to leave. Hold S to back up
straight into the detached garage. The door lifts automatically. Stop before exiting.
The mint map block marks the house and gold marks the garage. Approach the porch on
foot and use E to rest and recover the vehicle. H or Home returns to the driveway
from anywhere and cancels a time trial. River Run still begins at the waterfront.
The house is an exterior recreation based on one image, with a fictional site layout.
The SUV wheels are baked into the model. Other wheel positions and the reconstructed
sedan shell are approximate. The police SUV is a player vehicle.

## Coast edition • 03–05
Coast Run starts in the car. Hold W or push the stick forward. Follow 19 gold
markers south along the waterfront. Beyond Pine Grove Park turn right toward
Huron Avenue and left toward the bridge. R restarts. H drops you back at Poplar.
Escape or Pause opens Quick travel, lighting and optional synthesized motor sound.
Try Quick travel > Lighthouse Beach, drive toward the tower and walk onto the sand.
The military street crossing runs along the center road. The two outer roads end
at the river. Traffic, people, boats, park equipment and trees are ambient scenery
without physical interactions. The international bridges are scenery too.

Layout source for the curved north drive is the included local Edison centerline
from US Census Bureau 2024 TIGER/Line, St. Clair County. Distance, direction
and endpoints were adjusted to meet the game roads. Other areas, waterfront,
buildings, landmarks and crossings are stylized approximations for gameplay.
No real navigation implied. See Edison-source.txt for original data provenance.

## 06–08 Night Shift
Select Night Shift to start on foot downtown. B opens the gear locker,
Q cycles, F attacks, hold T at a gold ring to rob. Red diamonds mark rivals.
Cash and unlocks persist when storage is available. This is local single-player.
For mobile projects install Node 22 and use npm ci, npm run build, node stage.cjs
then npx cap sync android or npx cap sync ios (on Mac with Xcode and CocoaPods).
Build the debug APK using the manual Actions workflow or Android Studio.
Use the included web files for immediate play. See Night-Shift-Guide.pdf.

## Living City on a simulated touch display

![Poplar controls](screens/start.jpg)

![City map](screens/map.jpg)
