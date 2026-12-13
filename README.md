# Boundless Black 2 - Background_Border_33 Definitive Edition

Thank you to [magickappy](https://magickappy.github.io/boundless-black-2/) for creating Boundless Black 2. See the [original project credits](https://magickappy.github.io/boundless-black-2/credits/) for the contributors behind the base hack. Thanks also to [soupercell and the Radical Red team](https://www.pokecommunity.com/threads/437688/) for the 4.1 move data. Thanks to [JwowSquared (Radical Red Pokédex)](https://github.com/JwowSquared/Radical-Red-Pokedex/blob/488a0918194d567b5f7b02c396118d51fb9c81ce/data.js), [iriv24 (Emerald Imperium)](https://github.com/emeraldimperium/eidex), [the Elite Redux team](https://github.com/ForwardFeed/ER-nextdex), [Buffel Saft (Inclement Emerald)](https://github.com/BuffelSaft/pokeemerald), and [Skeli (Unbound)](https://github.com/Skeli789/Dynamic-Pokemon-Expansion/blob/fe058e0e3ac23cf968cf950de43332135bc1549d/src/Learnsets.c) for the learnset references.

This static site applies the English Definitive community patch v1.1.0.5 to a clean copy of the official English Boundless Black 2 v1.1.0 ROM. The page checks the source size and CRC32, verifies the bundled patch SHA-256 and BPS footer, then checks the output CRC32 before enabling the download. The page fetches the bundled BPS and processes the selected ROM in a web worker on the device. Where supported, the worker stages output in browser-managed local storage to avoid keeping the entire output in memory. If that temporary file fails partway through, the worker discards it and reapplies the verified patch in memory before checking the output again.

To update from an older version, first use [the original patcher](https://magickappy.github.io/boundless-black-2/download/) to build a clean English v1.1.0 ROM. Select that file in the Definitive patcher. Save in-game and back up your save file before switching builds. After patching, restart the game with the updated ROM and choose Continue on the title screen. Avoid loading an old emulator save state. It can show incorrect PP or outdated move data.

| File | Expected value |
| --- | --- |
| Source ROM CRC32 | `EDD59D15` |
| Source ROM SHA-256 | `de9de7d5d0bb6acd1e6fd7275b88ee84957cb1e9b2f87acb7f5b4c5813864949` |
| Patched ROM CRC32 | `7374B69C` |
| Patched ROM SHA-256 | `2c3eb84b9dac6bbf91be703f2055f5b234d55f6cdbef7b9535363255370c6a71` |
| Bundled patch SHA-256 | `0347045f0062189df027b7f39ac77c100cc0f408d3a2de1fc1b69d69bab0209e` |

## Community patch v1.1.0.5

On melonDS with JIT enabled, the next battle could freeze if you had already battled and then saved from the X menu. This update fixes that transition with both classic and 3D backgrounds. Tested with the ARM64 JIT on macOS. Confirmation on the AYN Thor running Android is still pending.

## Community patch v1.1.0.4

The Move Relearner in the party menu could freeze on a black screen when you tried to replace one of four moves. You can now choose which move to forget and finish learning the new one.

## Community patch v1.1.0.3

The battle against Hugh near the Victory Road exit could crash when he sent out Bouffalant after Unfezant. We fixed the crash and played through the entire fight with both classic and 3D backgrounds.

## Community patch v1.1.0.2

Some older saves froze as soon as you took control of your character. This update fixes the memory conflict behind that freeze. We tested the fix on an affected save from Victory Road.

Back up your .sav file, patch a clean English v1.1.0 ROM, then restart the game and choose Continue. You can keep your existing save. Avoid loading an old emulator save state.

## Community patch v1.1.0.1

This update brings 5,740 improvements from magickappy’s v1.1.0 to 1,165 learnsets. Every move from the previous Definitive level-up lists is still available at the same level or earlier. The search compares incoming gains with Definitive v1.0.10.10 and retained gains with the clean v1.1.0 base. When a list is full, existing Definitive moves take priority. There are 63 additional move names beyond the new base.

Shopping Mall Nine sells Triple Axel (TM180) and TMs 195–199. The upstairs vitamin counter now carries TMs 159, 160 and 164–167. If you’re bringing a save from v1.0.10, check your Bag. The original game now uses the old TM120–125 slots for different moves, so you may need to buy the six TMs again.

## Community patch v1.0.10.10

All 32 trainer looks now stay on when you save, pick up items, fish or surf. We also fixed sprint animations for 12 looks, including Red, Blue and Lance. The update keeps your existing stylist selection. After updating, restart the game and choose Continue on the title screen.

## Community patch v1.0.10.9

Eight new looks are available at the Pokémon Center stylist. Play as Red, Blue, Ethan, Lance, a Team Rocket Grunt, Lucas, Dawn or Lyra. Each has a matching Trainer Card portrait and Poké Ball throw. Both trainer profiles can choose all 32 looks. Red and the Rocket Grunt use adapted Ethan throws. Blue uses an adapted Silver throw. Thanks to Dazz, Dracon, Kaori and MufasaKong for the sprite sheets.

## Community patch v1.0.10.8

Bianca now appears on her own Trainer Card. The first release showed Gardenia there. Bianca’s throw and all other looks are unchanged.

## Community patch v1.0.10.7

All 24 looks now appear on your Trainer Card and in the throwing animation when you send out a Pokémon. Eight looks use native throws and 16 use adaptations of the in-game poses. Thanks to [DS Pokémon Hacking](https://ds-pokemon-hacking.github.io/docs/generation-v/resources/sprite_locations/b2w2-sprite_locations/) for documenting sprite locations. Select Original at the stylist to restore your usual trainer.

Ask the nature and Ability attendant at any Pokémon Center to change a party Pokémon’s Ball for free. You keep the Ball. The game remembers Balls in your Bag and any you obtain from now on. If you used your last one before updating, you’ll need to get another. The change updates the Ball stored on the Pokémon. Save in-game to keep it and your Ball history.

## Community patch v1.0.10.6

Join Avenue visitors and shopkeepers now use the original English dialogue again. Thanks to the player who reported the garbled text and traced it to shared message entries.

We restored both affected message files from clean v1.0.10 and added a build check to catch incorrectly encrypted lines. We verified visitor greetings, invitations and the salon menu in melonDS. We could reproduce the garbled text, but the reported crash remains unconfirmed.

## Community patch v1.0.10.5

All 24 looks now work while walking, running and cycling. We added running and cycling animations for 20 characters and fixed Roxie’s walking animation. The four protagonists keep their native animations. The other looks use new poses based on the in-game sprites. No external sprite packs were used. Special travel and story poses and battle portraits still use the original trainer.

Your saved selection carries over. Back up your in-game save and choose Continue after restarting with the updated ROM. Avoid loading an emulator state made with an older build.

## Community patch v1.0.10.4

This update adds 24 moves and 80 learnset entries across 64 forms. The Definitive Edition now has 142 extra moves. Use the search below to find each Pokémon and its new moves.

- **Zygarde** learns Core Enforcer at level 70 and Nihil Light at level 90. Only Complete and Mega Zygarde can use Nihil Light in battle. It is learned separately.
- **10% Zygarde** learns Thousand Arrows at level 59. Other forms learn it at level 82.

The other 21 moves include Alluring Voice, Beak Blast, Burn Up, Chilly Reception, Crafty Guard, Double Shock, Draco Barrage, Electrify, Fairy Lock, Flying Press, Glaive Rush, Ion Deluge, Mat Block, Mind Blown, Octolock, Plasma Fists, Pollen Puff, Powder, Spotlight, Stuff Cheeks, Tar Shot.

## Community patch v1.0.10.3

Change your look for free at any Pokémon Center. Find the stylist upstairs or by the right counter in the two smaller Centers. Choose from 24 in-game walking sprites, including N and Cynthia. Both lists work with either trainer profile. Cycling support followed in v1.0.10.5. If you saved inside, leave and reenter. Save in-game to keep your look or select Original to switch back. This update adds 7 moves for a total of 118 extra moves. Another 28 are still on our list.

- **Hoopa Unbound** learns Hyperspace Fury at level 1.
- **Toxapex** learns Baneful Bunker on evolution.
- **Turtonator** learns Shell Trap at level 45.
- **Obstagoon** learns Obstruct on evolution.
- **Beautifly** learns Silk Trap at level 20.
- **Turtonator** learns Burning Bulwark at level 57.
- **Hariyama** learns Upper Hand at level 1.

Shell Trap resolves at priority −3 without a separate setup message or an immediate response to a hit. Upper Hand checks the base priority of damaging moves. Ability bonuses do not count.

## Community patch v1.0.10.2

This update adds 9 moves, bringing the total to 111 extra moves compared with the official v1.0.10 release. Another 35 moves on our list are still unavailable.

- **Tinkaton** learns Gigaton Hammer on evolution. Crabominable learns it at level 54.
- **Necrozma** learns Photon Geyser at level 50.
- **Tornadus** learns Bleakwind Storm at level 58.
- **Bloodmoon Ursaluna** learns Blood Moon at level 70.
- **Eternatus** learns Dynamax Cannon at level 56. There are no Dynamax targets in this game.
- **Sirfetch’d** learns Meteor Assault at level 70.
- **Glimmora** learns Mortal Spin on evolution.
- **Tauros** learns Raging Bull at level 35.
- **Ninjask** learns Sonic Slash at level 54.
- **Primeape and Annihilape** now learn Rage Fist at level 35, down from level 64.

Open **Search all 576 learnset changes** to look up a Pokémon, move, or National Pokédex number. Select **Changes in v1.0.10.2** to see just the 20 entries in this release. Since Definitive v1.0.10, the updates have added 470 level-up entries and moved 106 to earlier levels across 396 learnsets for 330 species. No Pokémon loses a move. Some moves taught by TM or tutor in the reference games now have level-up entries chosen for Boundless.

## Community patch v1.0.10.1

Population Bomb and Bitter Malice bring the total to 102 added moves. We’ve updated 381 learnsets across 322 species, including alternate forms.

- **Maushold** learns Population Bomb at level 53. From level 46, the Move Reminder can also teach it Population Bomb from Tandemaus’s learnset.
- **Tandemaus** learns Population Bomb at level 46.
- **Hisuian Zorua** learns Swift at level 15 and Bitter Malice at level 24.
- **Hisuian Zoroark** learns Bitter Malice on evolution, Swift at level 15, and Hyper Voice at level 32.
- **Duraludon** learns Dragon Breath at level 9, Mirror Shot at level 15, Flash Cannon at level 27, Dragon Pulse at level 33, and Thunderbolt at level 39.

Population Bomb hits up to ten times and stops at the first miss. Bitter Malice uses its [Generation IX effect](https://pokemondb.net/move/bitter-malice). It has 75 base power and lowers the target’s Attack by one stage.

## Moves added in v1.0.10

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

Place the site files, including `.nojekyll` and `assets/definitive-v1.1.0.5.bps`, at the root of a dedicated repository or in its `/docs` folder. Choose **Settings → Pages → Deploy from a branch**, then select the matching branch and folder. Relative asset URLs also work under `https://OWNER.github.io/REPOSITORY/`. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Showcase assets

The page shows five native 256 × 192 battle screenshots captured in melonDS from English Definitive builds. The Chargestone Cave and Route 6 river screenshots come from an earlier English release with 3D Backdrops enabled. Select a scene to enlarge it and use Previous, Next or the arrow keys to browse. The remaining feature screenshots are from English Definitive and Community QoL emulator tests. The feature section uses [Pixelify Sans](https://github.com/google/fonts/tree/main/ofl/pixelifysans) by Stefie Justprince. The [SIL Open Font License](assets/fonts/pixelify-sans-OFL.txt) is included alongside the font.
