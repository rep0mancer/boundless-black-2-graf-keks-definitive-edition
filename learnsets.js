// Community release changes only. Each move gives its new level and previous level, if any.
// Zero means evolution. A missing previous level means the move is new to this learnset.
// A final 1 marks a change introduced in the latest community release.
const changes = [
  [16,"Pidgey",[["Wing Attack",16,null]]],
  [27,"Alolan Sandshrew",[["Icicle Spear",32,null]]],
  [28,"Alolan Sandslash",[["Iron Head",34,null]]],
  [29,"Nidoran F",[["Poison Tail",14,null]]],
  [30,"Nidorina",[["Poison Tail",14,null]]],
  [31,"Nidoqueen",[["Poison Tail",14,null],["Drill Run",29,null],["Poison Jab",36,null]]],
  [32,"Nidoran M",[["Poison Tail",14,null]]],
  [33,"Nidorino",[["Poison Tail",14,null]]],
  [34,"Nidoking",[["Poison Tail",14,null],["Drill Run",29,null],["Poison Jab",36,null]]],
  [35,"Clefairy",[["Spotlight",1,null,1],["Magical Leaf",23,null],["Dazzling Gleam",32,null]]],
  [36,"Clefable",[["Spotlight",1,null,1],["Draining Kiss",16,null],["Cosmic Power",25,null],["Dazzling Gleam",32,null],["Moonlight",40,null]]],
  [36,"Mega Clefable",[["Draining Kiss",16,null],["Cosmic Power",25,null],["Dazzling Gleam",32,null],["Moonlight",40,null]]],
  [38,"Ninetales",[["Will-O-Wisp",18,null],["Hex",25,null],["Extrasensory",34,null],["Fire Blast",51,null]]],
  [39,"Jigglypuff",[["Dazzling Gleam",33,null]]],
  [40,"Wigglytuff",[["Disarming Voice",11,null],["Sweet Kiss",20,null],["Alluring Voice",27,null,1],["Dazzling Gleam",31,null],["Hyper Voice",39,null]]],
  [41,"Zubat",[["Poison Fang",16,25]]],
  [42,"Golbat",[["Poison Fang",16,27],["Cross Poison",33,null]]],
  [43,"Oddish",[["Venoshock",20,null]]],
  [45,"Vileplume",[["Sleep Powder",20,null],["Giga Drain",29,null],["Toxic",39,null]]],
  [46,"Paras",[["Bullet Seed",23,null]]],
  [47,"Parasect",[["Seed Bomb",32,null]]],
  [48,"Venonat",[["Poison Fang",18,41],["Leech Life",30,35]]],
  [49,"Venomoth",[["Venoshock",24,null]]],
  [51,"Alolan Dugtrio",[["Iron Head",34,41]]],
  [52,"Alolan Meowth",[["Snarl",15,null],["Dark Pulse",36,55]]],
  [53,"Alolan Persian",[["Snarl",15,null],["Dark Pulse",36,69]]],
  [54,"Psyduck",[["Icy Wind",23,null]]],
  [57,"Primeape",[["Rage Fist",35,64]]],
  [59,"Arcanine",[["Flame Wheel",16,null],["Will-O-Wisp",26,null],["Flamethrower",39,null],["Heat Wave",43,null]]],
  [59,"Hisuian Arcanine",[["Rock Slide",32,null]]],
  [60,"Poliwag",[["Water Pulse",23,null]]],
  [61,"Poliwhirl",[["Flip Turn",33,null]]],
  [62,"Poliwrath",[["Liquidation",33,null]]],
  [70,"Weepinbell",[["Bullet Seed",33,null]]],
  [77,"Galarian Ponyta",[["Heart Stamp",16,null],["Zen Headbutt",32,null]]],
  [78,"Galarian Rapidash",[["Heart Stamp",16,null],["Psycho Cut",21,null],["Play Rough",32,49]]],
  [79,"Slowpoke",[["Liquidation",33,null]]],
  [83,"Galarian Farfetch’d",[["Brick Break",28,40]]],
  [86,"Seel",[["Water Pulse",14,null]]],
  [88,"Grimer",[["Poison Jab",32,null]]],
  [88,"Alolan Grimer",[["Poison Jab",33,null]]],
  [89,"Muk",[["Knock Off",27,null],["Poison Jab",33,null]]],
  [89,"Alolan Muk",[["Poison Jab",33,null]]],
  [90,"Shellder",[["Flip Turn",21,null]]],
  [91,"Cloyster",[["Icicle Spear",16,null],["Rock Blast",25,null],["Razor Shell",34,null],["Ice Beam",44,null]]],
  [93,"Haunter",[["Venoshock",21,null]]],
  [94,"Gengar",[["Venoshock",21,null]]],
  [94,"Mega Gengar",[["Venoshock",21,null]]],
  [94,"Gigantamax Gengar",[["Venoshock",21,null]]],
  [95,"Onix",[["Bulldoze",21,null]]],
  [98,"Krabby",[["Razor Shell",26,null]]],
  [99,"Kingler",[["Razor Shell",36,null]]],
  [99,"Gigantamax Kingler",[["Razor Shell",36,null]]],
  [102,"Exeggcute",[["Giga Drain",34,null]]],
  [103,"Exeggutor",[["Giga Drain",23,null],["Energy Ball",36,null],["Psychic",44,null]]],
  [103,"Alolan Exeggutor",[["Giga Drain",32,null],["Dragon Pulse",38,null]]],
  [106,"Hitmonlee",[["Rock Tomb",22,null]]],
  [113,"Chansey",[["Hyper Voice",32,null]]],
  [116,"Horsea",[["Dragon Breath",22,null]]],
  [117,"Seadra",[["Icy Wind",27,null]]],
  [121,"Starmie",[["Spotlight",1,null,1],["Bubble Beam",17,null],["Light Screen",27,null],["Psychic",34,null],["Power Gem",44,null]]],
  [121,"Mega Starmie",[["Bubble Beam",17,null],["Light Screen",27,null],["Psychic",34,null],["Power Gem",44,null]]],
  [122,"Mr. Mime",[["Dazzling Gleam",33,44]]],
  [122,"Galarian Mr. Mime",[["Freeze-Dry",35,44]]],
  [127,"Pinsir",[["Bug Bite",16,null]]],
  [127,"Mega Pinsir",[["Bug Bite",16,null]]],
  [128,"Tauros",[["Raging Bull",35,null]]],
  [128,"Paldean Tauros (Combat Breed)",[["Raging Bull",35,null]]],
  [128,"Paldean Tauros (Blaze Breed)",[["Temper Flare",32,null],["Raging Bull",35,null]]],
  [128,"Paldean Tauros (Aqua Breed)",[["Liquidation",32,null],["Raging Bull",35,null]]],
  [130,"Gyarados",[["Bounce",37,58]]],
  [130,"Mega Gyarados",[["Bounce",37,58]]],
  [136,"Flareon",[["Flame Charge",12,null]]],
  [137,"Porygon",[["Swift",14,null]]],
  [140,"Kabuto",[["Aqua Jet",15,31],["Rock Tomb",21,null],["Liquidation",32,null]]],
  [141,"Kabutops",[["Rock Tomb",21,null]]],
  [142,"Aerodactyl",[["Rock Blast",32,null]]],
  [142,"Mega Aerodactyl",[["Rock Blast",32,null]]],
  [143,"Snorlax",[["Fire Punch",31,null]]],
  [143,"Gigantamax Snorlax",[["Fire Punch",31,null]]],
  [146,"Moltres",[["Burn Up",99,null,1]]],
  [147,"Dratini",[["Breaking Swipe",20,null]]],
  [148,"Dragonair",[["Breaking Swipe",20,null]]],
  [155,"Cyndaquil",[["Burn Up",58,null,1]]],
  [156,"Quilava",[["Burn Up",68,null,1]]],
  [157,"Typhlosion",[["Flame Burst",26,null],["Burn Up",74,null,1]]],
  [157,"Hisuian Typhlosion",[["Burn Up",68,null,1]]],
  [158,"Totodile",[["Flip Turn",16,null]]],
  [159,"Croconaw",[["Flip Turn",17,null]]],
  [160,"Feraligatr",[["Flip Turn",17,null]]],
  [160,"Mega Feraligatr",[["Flip Turn",17,null]]],
  [162,"Furret",[["Dig",25,null]]],
  [163,"Hoothoot",[["Wing Attack",18,null]]],
  [164,"Noctowl",[["Hyper Voice",32,null]]],
  [165,"Ledyba",[["Silver Wind",17,null]]],
  [166,"Ledian",[["Air Slash",23,null],["Bug Buzz",32,null]]],
  [167,"Spinarak",[["Bug Bite",13,null]]],
  [170,"Chinchou",[["Ion Deluge",47,null,1]]],
  [171,"Lanturn",[["Ion Deluge",54,null,1]]],
  [172,"Pichu",[["Shock Wave",16,null]]],
  [173,"Cleffa",[["Disarming Voice",12,null],["Draining Kiss",20,null]]],
  [174,"Igglybuff",[["Draining Kiss",12,null],["Covet",17,null]]],
  [175,"Togepi",[["Draining Kiss",14,null],["Dazzling Gleam",32,null]]],
  [176,"Togetic",[["Dazzling Gleam",32,null]]],
  [179,"Mareep",[["Thunder Shock",5,null]]],
  [180,"Flaaffy",[["Thunder Shock",5,null],["Shock Wave",17,null]]],
  [181,"Ampharos",[["Ion Deluge",1,null,1]]],
  [181,"Mega Ampharos",[["Ion Deluge",1,null,1]]],
  [186,"Politoed",[["Rain Dance",22,null],["Hyper Voice",36,48],["Hydro Pump",48,null]]],
  [187,"Hoppip",[["Mega Drain",13,25]]],
  [188,"Skiploom",[["Aerial Ace",17,null]]],
  [191,"Sunkern",[["Seed Bomb",29,43]]],
  [193,"Yanma",[["Silver Wind",18,null],["Air Slash",36,54]]],
  [194,"Wooper",[["Bulldoze",16,null]]],
  [195,"Quagsire",[["Aqua Tail",34,null]]],
  [199,"Slowking",[["Chilly Reception",1,null,1]]],
  [199,"Galarian Slowking",[["Chilly Reception",1,null,1],["Venoshock",32,null]]],
  [200,"Misdreavus",[["Ominous Wind",15,null]]],
  [207,"Gligar",[["Wing Attack",14,null],["Bulldoze",23,null]]],
  [208,"Steelix",[["Iron Head",32,null],["Dig",38,43]]],
  [208,"Mega Steelix",[["Iron Head",32,null],["Dig",38,43]]],
  [211,"Qwilfish",[["Aqua Tail",35,45]]],
  [212,"Scizor",[["Iron Head",32,50]]],
  [212,"Mega Scizor",[["Iron Head",32,50]]],
  [215,"Sneasel",[["Icicle Spear",33,null]]],
  [215,"Hisuian Sneasel",[["Low Sweep",34,null]]],
  [222,"Galarian Corsola",[["Ominous Wind",16,null]]],
  [227,"Skarmory",[["Drill Peck",36,null]]],
  [227,"Mega Skarmory",[["Drill Peck",36,null]]],
  [230,"Kingdra",[["Dragon Pulse",32,45]]],
  [231,"Phanpy",[["Bulldoze",16,null]]],
  [233,"Porygon2",[["Swift",14,null]]],
  [237,"Hitmontop",[["Rock Slide",29,null]]],
  [238,"Smoochum",[["Freeze-Dry",24,null]]],
  [242,"Blissey",[["Hyper Voice",32,null]]],
  [246,"Larvitar",[["Stomping Tantrum",24,null]]],
  [247,"Pupitar",[["Stomping Tantrum",24,null]]],
  [253,"Grovyle",[["Dragon Breath",24,null],["Energy Ball",32,null]]],
  [258,"Mudkip",[["Flip Turn",15,null]]],
  [259,"Marshtomp",[["Flip Turn",33,null]]],
  [260,"Swampert",[["Flip Turn",33,null]]],
  [260,"Mega Swampert",[["Flip Turn",33,null]]],
  [267,"Beautifly",[["Silk Trap",20,null]]],
  [270,"Lotad",[["Mega Drain",10,18]]],
  [271,"Lombre",[["Giga Drain",23,null]]],
  [272,"Ludicolo",[["Bubble Beam",14,null],["Rain Dance",22,null],["Giga Drain",29,null],["Scald",36,null],["Energy Ball",45,null],["Hydro Pump",53,null]]],
  [273,"Seedot",[["Mega Drain",12,null]]],
  [276,"Taillow",[["Facade",20,null]]],
  [279,"Pelipper",[["Air Slash",32,null]]],
  [281,"Kirlia",[["Dazzling Gleam",24,null],["Psybeam",28,null]]],
  [282,"Gardevoir",[["Dazzling Gleam",29,null]]],
  [282,"Mega Gardevoir",[["Dazzling Gleam",29,null]]],
  [286,"Breloom",[["Bullet Seed",23,null]]],
  [287,"Slakoth",[["Covet",15,22]]],
  [288,"Vigoroth",[["Shadow Claw",26,null]]],
  [290,"Nincada",[["Bug Bite",14,null]]],
  [291,"Ninjask",[["Sonic Slash",54,null]]],
  [297,"Hariyama",[["Upper Hand",1,null]]],
  [298,"Azurill",[["Draining Kiss",14,null]]],
  [301,"Delcatty",[["Covet",13,null],["Heal Bell",22,null],["Body Slam",28,null],["Play Rough",36,null]]],
  [303,"Mawile",[["Play Rough",32,49],["Iron Head",36,45]]],
  [303,"Mega Mawile",[["Play Rough",32,49],["Iron Head",36,45]]],
  [307,"Meditite",[["Psycho Cut",21,null]]],
  [309,"Electrike",[["Shock Wave",17,null]]],
  [310,"Manectric",[["Shock Wave",17,null]]],
  [310,"Mega Manectric",[["Shock Wave",17,null]]],
  [311,"Plusle",[["Thunder Shock",11,null]]],
  [312,"Minun",[["Thunder Shock",11,null]]],
  [313,"Volbeat",[["Thunder Punch",25,null],["Lunge",32,null]]],
  [314,"Illumise",[["Dazzling Gleam",27,null],["Bug Buzz",32,null]]],
  [318,"Carvanha",[["Flip Turn",20,null]]],
  [329,"Vibrava",[["Breaking Swipe",37,null]]],
  [331,"Cacnea",[["Energy Ball",31,null]]],
  [332,"Cacturne",[["Energy Ball",32,null]]],
  [338,"Solrock",[["Zen Headbutt",30,null]]],
  [343,"Baltoy",[["Scorching Sands",32,null]]],
  [344,"Claydol",[["Scorching Sands",32,null]]],
  [353,"Shuppet",[["Phantom Force",32,54]]],
  [355,"Duskull",[["Shadow Ball",32,41]]],
  [357,"Tropius",[["Draco Barrage",52,null,1]]],
  [366,"Clamperl",[["Water Pulse",32,null]]],
  [375,"Metang",[["Iron Head",33,null]]],
  [395,"Empoleon",[["Mirror Shot",21,null]]],
  [400,"Bibarel",[["Aqua Tail",34,null]]],
  [406,"Budew",[["Giga Drain",32,null],["Venoshock",37,null]]],
  [407,"Roserade",[["Venoshock",19,null],["Giga Drain",26,null],["Sludge Bomb",34,null],["Energy Ball",42,null]]],
  [408,"Cranidos",[["Rock Throw",13,null],["Rock Tomb",21,null]]],
  [410,"Shieldon",[["Rock Tomb",14,null],["Iron Head",29,44]]],
  [411,"Bastiodon",[["Rock Tomb",14,null],["Iron Head",32,47]]],
  [413,"Sandy Wormadam",[["Bulldoze",24,null]]],
  [418,"Buizel",[["Bubble Beam",25,null]]],
  [419,"Floatzel",[["Aqua Tail",33,46]]],
  [421,"Cherrim",[["Dazzling Gleam",31,null]]],
  [423,"Gastrodon",[["Scald",30,null],["Earth Power",37,null]]],
  [433,"Chingling",[["Psyshock",33,null]]],
  [436,"Bronzor",[["Flash Cannon",32,null]]],
  [439,"Mime Jr.",[["Dazzling Gleam",33,null]]],
  [443,"Gible",[["Breaking Swipe",17,null]]],
  [446,"Munchlax",[["Bite",18,null]]],
  [447,"Riolu",[["Thunder Punch",25,null]]],
  [448,"Lucario",[["Flash Cannon",32,null]]],
  [448,"Mega Lucario",[["Flash Cannon",32,null]]],
  [448,"Mega Lucario Z",[["Flash Cannon",32,null]]],
  [451,"Skorupi",[["Cross Poison",29,49]]],
  [452,"Drapion",[["Poison Jab",32,null]]],
  [454,"Toxicroak",[["Upper Hand",1,null],["Poison Jab",32,49]]],
  [461,"Weavile",[["Icicle Spear",33,null]]],
  [466,"Electivire",[["Ion Deluge",1,null,1],["Plasma Fists",64,null,1]]],
  [468,"Togekiss",[["Draining Kiss",14,null],["Wish",21,null],["Dazzling Gleam",30,null],["Extrasensory",38,null]]],
  [470,"Leafeon",[["Leaf Blade",32,44]]],
  [471,"Glaceon",[["Ice Beam",32,null]]],
  [472,"Gliscor",[["Wing Attack",14,null],["Bulldoze",23,null]]],
  [474,"Porygon-Z",[["Swift",14,null]]],
  [475,"Gallade",[["Drain Punch",24,null]]],
  [475,"Mega Gallade",[["Drain Punch",24,null]]],
  [476,"Probopass",[["Flash Cannon",32,null]]],
  [478,"Froslass",[["Ice Spinner",33,null]]],
  [478,"Mega Froslass",[["Ice Spinner",33,null]]],
  [479,"Heat Rotom",[["Flame Burst",24,null]]],
  [479,"Wash Rotom",[["Scald",32,47]]],
  [479,"Frost Rotom",[["Freeze-Dry",32,54]]],
  [479,"Fan Rotom",[["Air Cutter",24,null]]],
  [479,"Mow Rotom",[["Giga Drain",32,47]]],
  [499,"Pignite",[["Low Sweep",21,null],["Fire Punch",32,null]]],
  [500,"Emboar",[["Low Sweep",21,null],["Fire Punch",32,null]]],
  [500,"Mega Emboar",[["Low Sweep",21,null],["Fire Punch",32,null]]],
  [509,"Purrloin",[["Assurance",16,28]]],
  [512,"Simisage",[["Recycle",18,null],["Acrobatics",25,null],["Knock Off",32,null]]],
  [514,"Simisear",[["Recycle",18,null],["Acrobatics",25,null],["Flamethrower",35,null],["Fire Blast",46,null]]],
  [516,"Simipour",[["Recycle",18,null],["Acrobatics",25,null],["Crunch",33,null],["Hydro Pump",46,null]]],
  [517,"Munna",[["Dazzling Gleam",30,null]]],
  [518,"Musharna",[["Moonlight",19,null],["Yawn",24,null],["Calm Mind",29,null],["Psychic",36,null],["Future Sight",45,null]]],
  [523,"Zebstrika",[["Ion Deluge",1,null,1]]],
  [530,"Excadrill",[["Iron Head",32,null]]],
  [530,"Mega Excadrill",[["Iron Head",32,null]]],
  [536,"Palpitoad",[["Earth Power",32,null]]],
  [537,"Seismitoad",[["Earth Power",32,null]]],
  [538,"Throh",[["Mat Block",1,null,1]]],
  [541,"Swadloon",[["Seed Bomb",32,null]]],
  [544,"Whirlipede",[["Poison Jab",29,null]]],
  [545,"Scolipede",[["Poison Jab",32,null]]],
  [545,"Mega Scolipede",[["Poison Jab",32,null]]],
  [546,"Cottonee",[["Dazzling Gleam",32,null]]],
  [547,"Whimsicott",[["Fairy Wind",13,null],["Giga Drain",23,null],["Dazzling Gleam",32,null],["Encore",37,null]]],
  [549,"Lilligant",[["Magical Leaf",12,null],["Giga Drain",24,null],["Energy Ball",37,null]]],
  [549,"Hisuian Lilligant",[["Leaf Blade",32,46]]],
  [562,"Yamask",[["Dark Pulse",27,null]]],
  [562,"Galarian Yamask",[["Bulldoze",18,null],["Crafty Guard",20,null,1],["Shadow Claw",30,null]]],
  [563,"Cofagrigus",[["Dark Pulse",27,null]]],
  [564,"Tirtouga",[["Rock Slide",32,45],["Aqua Tail",36,41]]],
  [565,"Carracosta",[["Rock Slide",32,47]]],
  [566,"Archen",[["Rock Slide",32,45]]],
  [567,"Archeops",[["Rock Slide",32,51]]],
  [569,"Garbodor",[["Cross Poison",32,null]]],
  [569,"Gigantamax Garbodor",[["Cross Poison",32,null]]],
  [570,"Zorua",[["Snarl",14,null],["Dark Pulse",32,null]]],
  [570,"Hisuian Zorua",[["Swift",15,null],["Bitter Malice",24,null],["Hyper Voice",32,null],["Nasty Plot",44,null],["Shadow Ball",48,null]]],
  [571,"Zoroark",[["Snarl",14,null],["Dark Pulse",32,null]]],
  [571,"Hisuian Zoroark",[["Bitter Malice",0,null],["Swift",15,null],["Hyper Voice",32,null]]],
  [573,"Cinccino",[["Covet",15,null],["Encore",22,null],["Hyper Voice",36,null],["After You",43,null]]],
  [577,"Solosis",[["Flash Cannon",29,null]]],
  [578,"Duosion",[["Flash Cannon",29,null]]],
  [579,"Reuniclus",[["Aura Sphere",36,null]]],
  [582,"Vanillite",[["Freeze-Dry",32,null]]],
  [590,"Foongus",[["Venoshock",33,null]]],
  [591,"Amoonguss",[["Sludge Bomb",33,43]]],
  [594,"Alomomola",[["Liquidation",32,null]]],
  [597,"Ferroseed",[["Bullet Seed",24,null]]],
  [604,"Eelektross",[["Ion Deluge",1,null,1],["Spark",15,null],["Thunder Punch",24,null],["Drain Punch",32,null],["Thunderbolt",38,null],["Wild Charge",46,null]]],
  [604,"Mega Eelektross",[["Spark",15,null],["Thunder Punch",24,null],["Drain Punch",32,null],["Thunderbolt",38,null],["Wild Charge",46,null]]],
  [605,"Elgyem",[["Shadow Ball",30,null]]],
  [606,"Beheeyem",[["Shadow Ball",30,null]]],
  [609,"Chandelure",[["Will-O-Wisp",21,null],["Shadow Ball",32,null],["Flamethrower",38,null],["Overheat",54,null]]],
  [609,"Mega Chandelure",[["Will-O-Wisp",21,null],["Shadow Ball",32,null],["Flamethrower",38,null],["Overheat",54,null]]],
  [612,"Haxorus",[["Glaive Rush",66,null,1]]],
  [616,"Shelmet",[["Bug Buzz",33,44]]],
  [617,"Accelgor",[["Bug Buzz",33,44]]],
  [618,"Galarian Stunfisk",[["Iron Head",26,null],["Dig",32,null]]],
  [620,"Mienshao",[["Knock Off",27,null]]],
  [624,"Pawniard",[["Iron Head",32,54]]],
  [633,"Deino",[["Scale Shot",33,null]]],
  [634,"Zweilous",[["Scale Shot",33,null]]],
  [635,"Hydreigon",[["Draco Barrage",85,null,1]]],
  [636,"Larvesta",[["Skitter Smack",17,null],["Flame Wheel",35,60]]],
  [641,"Tornadus",[["Bleakwind Storm",58,null]]],
  [641,"Therian Tornadus",[["Bleakwind Storm",58,null]]],
  [658,"Greninja",[["Mat Block",1,null,1]]],
  [658,"Battle Bond Greninja",[["Mat Block",1,null,1]]],
  [658,"Ash’s Greninja",[["Mat Block",1,null,1]]],
  [661,"Fletchling",[["Aerial Ace",15,null]]],
  [662,"Fletchinder",[["Blaze Kick",32,null]]],
  [666,"Vivillon",[["Powder",1,null,1]]],
  [667,"Litleo",[["Hyper Voice",29,43],["Incinerate",32,46]]],
  [668,"Pyroar",[["Hyper Voice",34,48]]],
  [668,"Mega Pyroar",[["Hyper Voice",34,48]]],
  [670,"Eternal Floette",[["Moonblast",32,46]]],
  [671,"Florges",[["Pollen Puff",1,null,1]]],
  [678,"Meowstic",[["Dark Pulse",29,null]]],
  [678,"Mega Meowstic (Male)",[["Dark Pulse",30,null]]],
  [678,"Mega Meowstic (Female)",[["Dark Pulse",30,null]]],
  [679,"Honedge",[["Shadow Claw",28,null],["Iron Head",33,42]]],
  [680,"Doublade",[["Shadow Claw",33,null]]],
  [681,"Aegislash",[["Shadow Ball",32,null]]],
  [681,"Blade Aegislash",[["Shadow Ball",32,null]]],
  [684,"Swirlix",[["Play Rough",33,49]]],
  [685,"Slurpuff",[["Play Rough",33,49]]],
  [686,"Inkay",[["Night Slash",24,46],["Psycho Cut",28,39]]],
  [687,"Malamar",[["Psycho Cut",28,39],["Night Slash",32,45]]],
  [688,"Binacle",[["Rock Slide",29,null]]],
  [691,"Dragalge",[["Dragon Pulse",33,53]]],
  [691,"Mega Dragalge",[["Dragon Pulse",33,40]]],
  [694,"Helioptile",[["Swift",21,null],["Electrify",45,null,1]]],
  [695,"Heliolisk",[["Electrify",1,null,1],["Swift",15,null],["Volt Switch",22,null],["Hyper Voice",31,null],["Thunderbolt",39,null]]],
  [696,"Tyrunt",[["Rock Tomb",16,null],["Rock Slide",28,null]]],
  [701,"Hawlucha",[["Flying Press",28,null,1],["Brick Break",33,null]]],
  [701,"Mega Hawlucha",[["Flying Press",28,null,1]]],
  [702,"Dedenne",[["Dazzling Gleam",32,null]]],
  [703,"Carbink",[["Moonblast",32,50]]],
  [707,"Klefki",[["Fairy Lock",1,null,1],["Crafty Guard",23,null,1],["Play Rough",33,43]]],
  [710,"Pumpkaboo",[["Seed Bomb",32,null],["Poltergeist",38,null]]],
  [711,"Gourgeist",[["Seed Bomb",32,null]]],
  [718,"Zygarde",[["Core Enforcer",70,null,1],["Thousand Arrows",82,null,1],["Nihil Light",90,null,1]]],
  [718,"10% Zygarde (Power Construct)",[["Thousand Arrows",59,null,1],["Core Enforcer",70,null,1],["Nihil Light",90,null,1]]],
  [718,"50% Zygarde",[["Core Enforcer",70,null,1],["Thousand Arrows",82,null,1],["Nihil Light",90,null,1]]],
  [718,"10% Zygarde",[["Thousand Arrows",59,null,1],["Core Enforcer",70,null,1],["Nihil Light",90,null,1]]],
  [718,"Complete Zygarde",[["Core Enforcer",70,null,1],["Thousand Arrows",82,null,1],["Nihil Light",90,null,1]]],
  [718,"Mega Zygarde",[["Core Enforcer",70,null,1],["Thousand Arrows",82,null,1],["Nihil Light",90,null,1]]],
  [720,"Hoopa Unbound",[["Hyperspace Fury",1,null]]],
  [724,"Decidueye",[["Thousand Arrows",65,null,1]]],
  [728,"Popplio",[["Bubble Beam",15,22]]],
  [730,"Primarina",[["Moonblast",32,44]]],
  [731,"Pikipek",[["Aerial Ace",12,null]]],
  [733,"Toucannon",[["Beak Blast",0,null,1],["Body Slam",32,null]]],
  [738,"Vikavolt",[["Thunderbolt",36,45]]],
  [739,"Crabrawler",[["Drain Punch",32,null]]],
  [740,"Crabominable",[["Drain Punch",32,null],["Gigaton Hammer",54,null]]],
  [740,"Mega Crabominable",[["Drain Punch",32,null]]],
  [741,"Oricorio",[["Revelation Dance",29,40]]],
  [741,"Pom-pom Oricorio",[["Revelation Dance",29,40]]],
  [741,"Pa’u Oricorio",[["Revelation Dance",29,40]]],
  [741,"Sensu Oricorio",[["Revelation Dance",29,40]]],
  [743,"Ribombee",[["Pollen Puff",0,null,1]]],
  [745,"Midnight Lycanroc",[["Upper Hand",1,null]]],
  [747,"Mareanie",[["Acid Spray",15,null],["Liquidation",36,49]]],
  [748,"Toxapex",[["Baneful Bunker",0,null],["Acid Spray",15,null]]],
  [752,"Araquanid",[["Liquidation",32,44]]],
  [755,"Morelull",[["Giga Drain",23,29],["Spotlight",46,null,1]]],
  [756,"Shiinotic",[["Dazzling Gleam",32,null],["Spotlight",53,null,1]]],
  [758,"Salazzle",[["Sludge Bomb",32,null]]],
  [759,"Stufful",[["Force Palm",21,null],["Stomp",25,null]]],
  [764,"Comfey",[["Dazzling Gleam",32,null]]],
  [765,"Oranguru",[["Hyper Voice",32,null],["Psychic",37,43]]],
  [766,"Passimian",[["Upper Hand",1,null],["Drain Punch",33,null]]],
  [769,"Sandygast",[["Earth Power",33,45]]],
  [770,"Palossand",[["Earth Power",33,47]]],
  [775,"Komala",[["Zen Headbutt",27,null]]],
  [776,"Turtonator",[["Dragon Breath",22,null],["Shell Trap",45,null],["Burning Bulwark",57,null]]],
  [777,"Togedemaru",[["Iron Head",32,null]]],
  [778,"Mimikyu",[["Shadow Sneak",17,27],["Play Rough",33,46]]],
  [778,"Busted Mimikyu",[["Shadow Sneak",17,27],["Play Rough",33,46]]],
  [779,"Bruxish",[["Psychic Fangs",29,41]]],
  [780,"Drampa",[["Hyper Voice",32,49]]],
  [780,"Mega Drampa",[["Hyper Voice",32,50]]],
  [781,"Dhelmise",[["Grassy Glide",33,null],["Phantom Force",37,47]]],
  [784,"Kommo-o",[["Draco Barrage",77,null,1]]],
  [796,"Xurkitree",[["Ion Deluge",67,null,1]]],
  [799,"Guzzlord",[["Draco Barrage",77,null,1]]],
  [800,"Necrozma",[["Photon Geyser",50,null]]],
  [800,"Dusk Necrozma",[["Photon Geyser",50,null]]],
  [800,"Dawn Necrozma",[["Photon Geyser",50,null]]],
  [800,"Ultra Necrozma",[["Photon Geyser",50,null]]],
  [801,"Magearna",[["Crafty Guard",1,null,1]]],
  [806,"Blacephalon",[["Mind Blown",59,null,1]]],
  [807,"Zeraora",[["Plasma Fists",43,null,1]]],
  [808,"Meltan",[["Flash Cannon",33,40]]],
  [813,"Scorbunny",[["Flame Charge",13,17]]],
  [819,"Skwovet",[["Stuff Cheeks",10,null,1]]],
  [820,"Greedent",[["Stuff Cheeks",10,null,1]]],
  [822,"Corvisquire",[["Thief",20,null]]],
  [830,"Eldegoss",[["Leaf Tornado",32,null]]],
  [836,"Boltund",[["Electrify",1,null,1]]],
  [838,"Carkol",[["Burn Up",55,null,1]]],
  [839,"Coalossal",[["Tar Shot",0,null,1],["Burning Bulwark",50,null],["Burn Up",63,null,1]]],
  [839,"Gigantamax Coalossal",[["Tar Shot",0,null,1],["Burning Bulwark",50,null],["Burn Up",63,null,1]]],
  [841,"Flapple",[["Breaking Swipe",23,null]]],
  [842,"Appletun",[["Dragon Pulse",34,40]]],
  [848,"Toxel",[["Shock Wave",21,null]]],
  [850,"Sizzlipede",[["Burn Up",55,null,1]]],
  [851,"Centiskorch",[["Burn Up",67,null,1]]],
  [851,"Gigantamax Centiskorch",[["Burn Up",67,null,1]]],
  [852,"Clobbopus",[["Flip Turn",23,null]]],
  [853,"Grapploct",[["Octolock",0,null,1],["Liquidation",31,null]]],
  [859,"Impidimp",[["Draining Kiss",17,null],["Snarl",22,null]]],
  [860,"Morgrem",[["Draining Kiss",17,null],["Snarl",22,null],["Dazzling Gleam",32,null]]],
  [862,"Obstagoon",[["Obstruct",0,null]]],
  [863,"Perrserker",[["Knock Off",25,null]]],
  [864,"Cursola",[["Ominous Wind",16,null]]],
  [865,"Sirfetch’d",[["Low Sweep",21,null],["Meteor Assault",70,null]]],
  [866,"Mr. Rime",[["Freeze-Dry",35,44]]],
  [867,"Runerigus",[["Crafty Guard",20,null,1],["Bulldoze",21,null]]],
  [869,"Alcremie",[["Mystical Fire",27,null]]],
  [869,"Gigantamax Alcremie",[["Mystical Fire",27,null]]],
  [870,"Falinks",[["Brick Break",36,null]]],
  [870,"Mega Falinks",[["Brick Break",36,null]]],
  [875,"Eiscue",[["Ice Spinner",32,null]]],
  [875,"Noice Eiscue",[["Ice Spinner",32,null]]],
  [876,"Indeedee",[["Hyper Voice",32,null]]],
  [876,"Female Indeedee",[["Hyper Voice",32,null]]],
  [878,"Cufant",[["Heavy Slam",21,null],["Iron Head",32,40]]],
  [880,"Dracozolt",[["Thunder Fang",22,null]]],
  [881,"Arctozolt",[["Spark",32,null]]],
  [882,"Dracovish",[["Breaking Swipe",23,null],["Liquidation",32,null]]],
  [883,"Arctovish",[["Liquidation",32,null],["Icicle Spear",37,null]]],
  [884,"Duraludon",[["Dragon Breath",9,null],["Mirror Shot",15,null],["Flash Cannon",27,54],["Dragon Pulse",33,null],["Thunderbolt",39,null]]],
  [884,"Gigantamax Duraludon",[["Dragon Breath",9,null],["Mirror Shot",15,null],["Flash Cannon",27,54],["Dragon Pulse",33,null],["Thunderbolt",39,null]]],
  [885,"Dreepy",[["Dragon Breath",16,null],["Sucker Punch",22,null],["Breaking Swipe",26,null],["Phantom Force",35,null],["Dragon Dance",42,null]]],
  [886,"Drakloak",[["Breaking Swipe",26,null],["Phantom Force",32,48]]],
  [890,"Eternatus",[["Dynamax Cannon",56,null]]],
  [892,"Urshifu",[["Throat Chop",33,null]]],
  [892,"Gigantamax Single Strike Urshifu",[["Throat Chop",33,null]]],
  [901,"Bloodmoon Ursaluna",[["Earth Power",32,48],["Tri Attack",37,null],["Blood Moon",70,null]]],
  [903,"Sneasler",[["Low Sweep",34,null]]],
  [918,"Spidops",[["Silk Trap",0,null],["Upper Hand",1,null]]],
  [922,"Pawmo",[["Drain Punch",32,null]]],
  [923,"Pawmot",[["Thunder Punch",32,null],["Drain Punch",37,null],["Double Shock",60,null,1]]],
  [924,"Tandemaus",[["Population Bomb",46,null]]],
  [925,"Maushold",[["Population Bomb",53,null]]],
  [928,"Smoliv",[["Magical Leaf",17,null]]],
  [929,"Dolliv",[["Magical Leaf",17,null],["Hyper Voice",32,null]]],
  [930,"Arboliva",[["Magical Leaf",17,null],["Hyper Voice",32,null]]],
  [940,"Wattrel",[["Volt Switch",20,36],["Air Slash",24,null]]],
  [948,"Toedscool",[["Giga Drain",24,44]]],
  [949,"Toedscruel",[["Earth Power",32,50]]],
  [959,"Tinkaton",[["Gigaton Hammer",0,null]]],
  [970,"Glimmora",[["Mortal Spin",0,null]]],
  [970,"Mega Glimmora",[["Mortal Spin",0,null]]],
  [979,"Annihilape",[["Rage Fist",35,64]]],
  [980,"Clodsire",[["Dig",32,null]]],
  [981,"Farigiraf",[["Hyper Voice",33,null]]],
  [992,"Iron Hands",[["Plasma Fists",56,null,1]]],
  [998,"Baxcalibur",[["Glaive Rush",0,null,1]]],
  [999,"Gimmighoul",[["Ominous Wind",14,null],["Shadow Ball",36,null]]],
  [1000,"Gholdengo",[["Ominous Wind",12,null],["Flash Cannon",29,null]]],
  [1011,"Dipplin",[["Giga Drain",26,null]]],
  [1015,"Munkidori",[["Venoshock",33,null]]],
  [1016,"Fezandipiti",[["Play Rough",33,null]]],
  [1018,"Archaludon",[["Dragon Breath",9,null],["Mirror Shot",15,null],["Flash Cannon",27,54],["Dragon Pulse",33,48],["Thunderbolt",39,null]]],
  [1019,"Hydrapple",[["Giga Drain",33,null]]],
  [1020,"Gouging Fire",[["Burning Bulwark",49,null]]]
];

const root = document.querySelector('#learnsets');
const input = root.querySelector('#learnset-query');
const filter = root.querySelector('#learnset-filter');
const count = root.querySelector('#learnset-count');
const reset = root.querySelector('#learnset-reset');
const list = root.querySelector('#learnset-list');
const paging = root.querySelector('#learnset-paging');
const back = root.querySelector('#learnset-back');
const next = root.querySelector('#learnset-next');
const page = root.querySelector('#learnset-page');
const perPage = 8;
let current = 0;
let matches = [];

function normalized(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/♀/g, 'f').replace(/♂/g, 'm')
    .replace(/[^a-z0-9]/g, '');
}

function node(tag, text) {
  const item = document.createElement(tag);
  item.textContent = text;
  return item;
}

function card([number, species, moves]) {
  const item = document.createElement('li');
  const name = node('h3', species);
  name.append(node('span', ' #' + String(number).padStart(4, '0')));
  const entries = document.createElement('ul');
  for (const [move, level, old] of moves) {
    const row = document.createElement('li');
    const when = level === 0 ? 'On evolution' : 'Lv. ' + level;
    const label = old === null ? 'New · ' + when : 'Lv. ' + old + ' → ' + level;
    row.className = old === null ? 'added' : 'earlier';
    row.append(node('span', move), node('span', label));
    entries.append(row);
  }
  item.append(name, entries);
  if (species === 'Maushold' && moves.some(([move]) => move === 'Population Bomb')) {
    item.append(node('p', 'From level 46, the Move Reminder can also teach Maushold Population Bomb from Tandemaus’s learnset.'));
  }
  return item;
}

function showPage() {
  const pages = Math.ceil(matches.length / perPage);
  const start = current * perPage;
  list.replaceChildren(...matches.slice(start, start + perPage).map(card));
  paging.hidden = pages <= 1;
  back.disabled = current === 0;
  next.disabled = current + 1 >= pages;
  page.textContent = pages ? (current + 1) + ' / ' + pages : '';
}

function search() {
  const words = input.value.split(/\s+/).map(normalized).filter(Boolean);
  const selected = filter.value;
  let total = 0;
  matches = [];
  for (const [number, species, moves] of changes) {
    const name = normalized(species);
    const entries = moves.filter(([move, level, old, latest]) => {
      if (selected === 'latest' && !latest) return false;
      if (selected === 'added' && old !== null) return false;
      if (selected === 'earlier' && old === null) return false;
      const title = normalized(move);
      return words.every(word => /^\d+$/.test(word)
        ? Number(word) === number
        : name.includes(word) || title.includes(word));
    });
    if (entries.length) {
      matches.push([number, species, entries]);
      total += entries.length;
    }
  }
  reset.hidden = !input.value && selected === 'all';
  count.textContent = total
    ? total + (total === 1 ? ' change in ' : ' changes in ') + matches.length + (matches.length === 1 ? ' learnset' : ' learnsets')
    : 'No matches. Try a different name or clear the filters.';
  current = 0;
  showPage();
}

function turn(direction) {
  current += direction;
  showPage();
  const heading = list.querySelector('h3');
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  list.scrollIntoView({block:'start'});
}

input.addEventListener('input', search);
filter.addEventListener('change', search);
reset.addEventListener('click', () => {
  input.value = '';
  filter.value = 'all';
  search();
  input.focus();
});
back.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
root.querySelector('#learnset-close').addEventListener('click', () => {
  root.open = false;
  root.querySelector('summary').focus();
});
search();
