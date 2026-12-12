# Boundless Black 2 - Background_Border_33 Definitive Edition

Thank you to [magickappy](https://magickappy.github.io/boundless-black-2/) for creating Boundless Black 2. See the [original project credits](https://magickappy.github.io/boundless-black-2/credits/) for the contributors behind the base hack. Thanks also to [soupercell and the Radical Red team](https://www.pokecommunity.com/threads/437688/) for the 4.1 move data.

This static site applies the English Definitive community BPS to the clean English Boundless Black 2 v1.0.10 ROM. The page checks the source size and CRC32, verifies the bundled patch SHA-256 and BPS footer, then checks the output CRC32 before enabling the download. The page fetches the bundled BPS and processes the selected ROM in a web worker on the device. Where supported, the worker stages output in browser-managed local storage to avoid keeping the entire output in memory. If that temporary file fails partway through, the worker discards it and reapplies the verified patch in memory before checking the output again.

To update from an older version, first use [the original patcher](https://magickappy.github.io/boundless-black-2/download/) to build a clean English v1.0.10 ROM. Select that file in the Definitive patcher. Back up your in-game save before switching builds.

| File | Expected value |
| --- | --- |
| Source ROM CRC32 | `244B8704` |
| Source ROM SHA-256 | `0461a6c1d68633d9dbe8fc842134d6373cb6221999abfd9881f084dfb1c0d9fc` |
| Patched ROM CRC32 | `791B5BD5` |
| Patched ROM SHA-256 | `b53bed0501ded388032b8422399c10e0cd530f7388542743b1cc53293a1d8e95` |
| Bundled patch SHA-256 | `c570bf0dc3a5033659c7698eac26b17af74c5364e60a9bc535625f796576e353` |

## New moves in this update

| Move | How to learn it |
| --- | --- |
| Purify | Pyukumuku at level 21 |
| Jungle Healing | Zarude at level 1 or via the Move Reminder |
| Dire Claw | Sneasler on evolution |
| Triple Arrows | Hisuian Decidueye on evolution or Blaziken at level 39 |

Matcha Gotcha now hits both opponents in Double Battles and restores HP based on damage to both targets.

## Optional battle backgrounds

Some dynamic scenes still show awkward Pokémon placement or uneven scenery. In the game, set **3D Backdrops** to **Off** in **Options** to use the classic battle backgrounds. Save the game to keep the setting after restarting.

## Local preview

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. The page uses a secure context through localhost or HTTPS for the checksum implementation.

## GitHub Pages

Place the site files, including `.nojekyll` and `assets/definitive-v1.0.10.bps`, at the root of a dedicated repository or in its `/docs` folder. Choose **Settings → Pages → Deploy from a branch**, then select the matching branch and folder. Relative asset URLs also work under `https://OWNER.github.io/REPOSITORY/`. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Showcase assets

The page shows five native 256 × 192 battle screenshots captured in melonDS from English Definitive builds. The Chargestone Cave and Route 6 river screenshots come from an earlier English release with 3D Backdrops enabled. Select a scene to enlarge it and use Previous, Next or the arrow keys to browse. The remaining feature screenshots are from English Definitive and Community QoL emulator tests. The feature section uses [Pixelify Sans](https://github.com/google/fonts/tree/main/ofl/pixelifysans) by Stefie Justprince. The [SIL Open Font License](assets/fonts/pixelify-sans-OFL.txt) is included alongside the font.
