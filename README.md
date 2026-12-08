# Boundless Black 2 - Background_Border_33 Definitive Edition

Thank you to [magickappy](https://magickappy.github.io/boundless-black-2/) for creating Boundless Black 2. See the [original project credits](https://magickappy.github.io/boundless-black-2/credits/) for the contributors behind the base hack. Thanks also to [soupercell and the Radical Red team](https://www.pokecommunity.com/threads/437688/) for the 4.1 move data.

This static site applies the English Definitive community BPS to the clean English Boundless Black 2 v1.0.9 ROM. The page checks the source size and CRC32, verifies the bundled patch SHA-256 and BPS footer, then checks the output CRC32 before enabling the download. The page fetches the bundled BPS and processes the selected ROM in a web worker on the device. Where supported, the worker stages output in browser-managed local storage to avoid keeping the entire output in memory. If that temporary file fails partway through, the worker discards it and reapplies the verified patch in memory before checking the output again.

| File | Expected value |
| --- | --- |
| Source ROM CRC32 | `362B6CC1` |
| Patched ROM CRC32 | `477667DD` |
| Patched ROM SHA-256 | `6e662b43f06d4a652c08a04f1b45486a0343aaf42dce176b2a792a11d4b279cf` |
| Bundled patch SHA-256 | `584c1b50edb6bed2cfa7ff1eab599b357321625826836b655165a0955cbe11ff` |

Some dynamic scenes still show awkward Pokémon placement or uneven scenery. In the game, set **3D Backdrops** to **Off** in **Options** to use the classic battle backgrounds. Save the game to keep the setting after restarting.

## Local preview

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. The page uses a secure context through localhost or HTTPS for the checksum implementation.

## GitHub Pages

Place the site files, including `.nojekyll` and `assets/definitive-v1.0.9.bps`, at the root of a dedicated repository or in its `/docs` folder. Choose **Settings → Pages → Deploy from a branch**, then select the matching branch and folder. Relative asset URLs also work under `https://OWNER.github.io/REPOSITORY/`. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Showcase assets

The page shows five native 256 × 192 battle screenshots captured in melonDS from English Definitive builds. The Chargestone Cave and Route 6 river screenshots come from the current release with 3D Backdrops enabled. Select a scene to enlarge it and use Previous, Next or the arrow keys to browse. The remaining feature screenshots are from English Definitive and Community QoL emulator tests. The feature section uses [Pixelify Sans](https://github.com/google/fonts/tree/main/ofl/pixelifysans) by Stefie Justprince. The [SIL Open Font License](assets/fonts/pixelify-sans-OFL.txt) is included alongside the font.
