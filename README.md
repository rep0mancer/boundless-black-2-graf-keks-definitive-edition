# Boundless Black 2 - Background_Border_33 Definitive Edition

Thank you to [magickappy](https://magickappy.github.io/boundless-black-2/) for creating Boundless Black 2. See the [original project credits](https://magickappy.github.io/boundless-black-2/credits/) for the contributors behind the base hack. Thanks also to [soupercell and the Radical Red team](https://www.pokecommunity.com/threads/437688/) for the 4.1 move data.

This static site applies the English Definitive community BPS to the clean English Boundless Black 2 v1.0.9 ROM. The page checks the source size and CRC32, verifies the bundled patch SHA-256 and BPS footer, then checks the output CRC32 before enabling the download. The page fetches the bundled BPS and processes the selected ROM in a web worker on the device. Where supported, the worker stages output in browser-managed local storage to avoid keeping the entire output in memory. If that temporary file fails partway through, the worker discards it and reapplies the verified patch in memory before checking the output again.

| File | Expected value |
| --- | --- |
| Source ROM CRC32 | `362B6CC1` |
| Patched ROM CRC32 | `AF686E89` |
| Patched ROM SHA-256 | `1888676f4103d43b24b7dbfaeaf318bb75b6884312a8e12b552f4e3c9968bea0` |
| Bundled patch SHA-256 | `14724fdf5f0fadfbad2fa3f412396f7abcd7aa4675523fa83765631af0ad42df` |

## Local preview

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. The page uses a secure context through localhost or HTTPS for the checksum implementation.

## GitHub Pages

Place the site files, including `.nojekyll` and `assets/definitive-v1.0.9.bps`, at the root of a dedicated repository or in its `/docs` folder. Choose **Settings → Pages → Deploy from a branch**, then select the matching branch and folder. Relative asset URLs also work under `https://OWNER.github.io/REPOSITORY/`. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Showcase assets

The battle gallery contains nine native 256 × 192 screenshots captured in melonDS from English Definitive builds. The Route 6 river and Route 7 tower screenshots show the revised shoreline and ground in live battles. Select a scene to enlarge it and use Previous, Next or the arrow keys to browse. The remaining feature screenshots are from English Definitive and Community QoL emulator tests. The feature section uses [Pixelify Sans](https://github.com/google/fonts/tree/main/ofl/pixelifysans) by Stefie Justprince. The [SIL Open Font License](assets/fonts/pixelify-sans-OFL.txt) is included alongside the font.
