# Tumbleweed Gulch Shooting Gallery

A kid-friendly Old West carnival shooting gallery from Tiny Mana Studios. Your phone is the light gun.

**Play:** https://tinymana.github.io/ShootingGallery/

## Play on the TV (phone light guns)
1. On the TV, or a laptop plugged into the TV, open **https://tinymana.github.io/ShootingGallery/**. Click the TV screen once so sound can play.
2. On your phone, scan the QR code on the TV (or open https://tinymana.github.io/ShootingGallery/kit/gun.html and type the 4-letter code).
3. Tap **Turn on aiming** (on iPhone, tap Allow for motion access), point the top of your phone at the middle of the TV and tap **Center**.
4. Press **Play** on your phone. Point to aim and press the big **FIRE** button. A second phone can join as Player 2.
5. When the round ends, type your initials on your phone to post your score to the TV's Top Scores.

If the sight feels too fast or too slow, use the Aim speed buttons on the phone. **Re-center** fixes drift. Phones without a motion sensor get a touchpad instead.

## Play on one device
Open the game page on a phone, tablet or computer and tap the targets directly. On a phone you can also turn on *Light-gun aim* to tilt-aim at the phone's own screen.

## How to play
- You get 60 seconds a round.
- Bandits are 50, the golden horseshoe is 300, and don't hit the sheriff's cat!
- Hits in a row build a streak multiplier (x2, x3, x4).
- Gags to find: ring the bell 3 times, light all 4 lanterns, hit the moon 3 times, hit the cactus bullseye, open the outhouse, make the skeleton dance, play the piano and spook the buzzard.

## Files
- `index.html`: the game screen (canvas, synthesized sound, no build step)
- `kit/`: the **Tiny Mana Light Gun Kit**, a reusable phone light-gun controller for any TV game. See [kit/README.md](kit/README.md) and the [test range demo](https://tinymana.github.io/ShootingGallery/kit/demo.html).
- `gun.html`: forwards old links to `kit/gun.html`
- `art/`: hand-painted art pack, converted to web-sized WebP/JPEG, plus `sprites.json` (size and anchor for each sprite)
- `fonts/Rye-Regular.ttf`: the Rye typeface (SIL Open Font License)

Top Scores are kept on the TV's browser. Add `?local` to the URL to test the TV and phone guns as tabs in one browser.
