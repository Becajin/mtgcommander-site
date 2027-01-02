# MTG Commander · Patch notes

Every update of the game, newest first. Added, removed, fixed and changed: what is new for you at the table.

## Version 2027.01.01.2315 · January 1, 2027
- **Theme and Board in the Profile:** their windows open in front of the Profile again, not behind it.
- **Spectators can leave from the menu:** the menu (Escape) has "Stop watching" instead of Concede, which did nothing for a spectator. In a replay, or once you are out of a game, it has a Leave button too.
- **Storm count:** it goes back to 0 the moment a new turn begins. Last turn's number stayed until everything had untapped.
- **Reported and fixed, live with the next server update: Wonder.** A Wonder that died while an opponent controlled it gave that opponent's creatures flying from the graveyard. It will help its owner's creatures again, as will Anger and similar cards. Thanks for the report!
- **Reported and fixed, live with the next server update: Q, Stacking the Deck.** The card it exiled wasn't shown. It will be shown behind Q.

## Version 2027.01.01.1955 · January 1, 2027
- **A new table layout: your board large, the others in a row.** For 3 and 4 players (Settings, table layout: "Your board large, the others in a row"): up to three boards of the same size across the top with their hand, graveyard, library and exile, and the other half of the table is yours.
- **Everyone's own board in that layout:** each opponent's cards lie on the board that player chose, and every bot picks a different one.
- **Fold panels away (every table):** small arrows fold the log and chat to the left edge, the turn bar to its current step (green on your turn, red on an opponent's) and the decision box to its buttons. The game remembers what is folded.
- **Click a target on the stack to find it:** what the spells and abilities on the stack aim at stands as small buttons under the stack. Point at one and its target lights up; click it and the table goes dark around it for a moment. A graveyard or exile opens with the card marked, and a small board comes into view. It also works the other way round: point at a card on the table and the spells that target it light up.
- **Change server:** a small "Change server" button in the main menu's bottom bar (and a link on the login screen) opens your list of servers: switch to another, add one by its address or an invite link, remove one. Each server keeps its own login on your PC, and the game opens the server you used last. Nothing changes if you only play on ours: it stays preset and you stay logged in. The bar now says which server you're on.
- **Six more meme emotes:** Suffering from success (Tasigur), Gigachad "Yes." (Gideon), I can't read (Mabel), Wait, that's illegal (Lavinia), Elmo rise (Rakdos) and No, God! Please, no! (Ezuri).
- **Four more meme emotes:** Let me explain my combo (Saheeli as Pepe Silvia), I'm in danger (Krenko), When they say it's a casual deck (Nicol Bolas laughing) and Stonks (Ragavan).
- **Two more meme emotes:** Boo this man! (Niko Aris) and I came in like a wrecking ball (Chandra).
- **Behind the scenes: the game copes with missing art and sounds** (a first step towards a version others can host, without the art made from the cards): a missing picture, sound or piece of music is skipped quietly, themes and boards you don't have aren't offered, and an emote a friend sends that your game lacks shows as a speech bubble with its words. Nothing changes in your game.
- **Behind the scenes: the art made from the cards can come as a pack of its own** (the flavour pack); the game loads it, and an update that only moves a pack copies it on your PC instead of downloading it again. Nothing changes in your game.
- **Tables with a password:** set one when you create a table, and only players who know it can join or watch. The players at the table see it, to pass it on; whoever is in once isn't asked again. The list shows which tables need one.
- **No more waiting in the lobby after a server restart:** the first deck someone picked could hold up joining, watching and leaving for everyone.
- **Surge, Halo and Ripple foils look like the real ones:** rebuilt after photos of real cards. Surge has the folded streaks with one rainbow across them, Halo thin marbled rings around the light, Ripple wide rings that cross in bright points. Gamma is the same surge pattern in green
- **New show decks every week:** the decks of new SCG Commander VS, Game Knights, Commander at Home and Shuffle Up & Play episodes join the deck choice by themselves, each Monday (so far the show tabs stopped in November). The first look brings SCG Commander VS up to #522 and Commander at Home up to episode 119.
- **Stronger card effects:** cards that come from a graveyard or library, surge and many triggers are easier to see, spell books are worn old tomes whose pages turn, and a charge counter's light fills the whole card with its border. A creature that levels up to a new band flares up in a column of golden light.
- **Tokens that enter tapped and attacking show whom they attack:** with more than one player or planeswalker to choose from, you see the attack view with the new creatures side by side and an arrow from the one you are asked about.
- **"All attack" keeps its place when a creature has to attack:** a creature the game declares for you no longer turns the first button into Done.
- **Bots understand 350 more cards:** triggers about a certain player or creature, forced blocks, effects that come later, and many cards with rules of their own. A bonus for the whole team no longer counts as if every creature beat the same blocker.
- **Bots do their combat math:** they work out each fight exactly, with several blockers, first and double strike, trample, deathtouch, indestructible and pump abilities. Attacks that are worse in every way than another one drop out early, and a blocker with a pump ability now uses it to win its fight. Before attacking they check who can really block the attack back: flying, reach, menace and the like, evasion a creature can still gain (Psychic Frog), and your creature lands.
- **Bots cast their cards in the right order:** they try their plays in other orders, before and after the attack, and take another order when it leaves them with more.
- **Bots use their fetch lands in time,** also to pay for an answer when your attack would kill them.
- **Bots clear the way for their attack:** before attacking they try what tapping, destroying or bouncing a blocker, or animating a land, would let through, and they check a win against your real blocks before they go for it. Once the way is open for a win, they attack with everything instead of keeping creatures at home.
- **Bots attack more often when it costs them nothing,** and cast creatures with haste before the attack instead of after it. They also weigh sending only their strongest creatures, and no longer keep a card they could cast just because they played a land.
- **Bots use X spells and energy properly:** they tried the smallest amount first, so a Wrath of the Skies that would have saved them stayed in hand. Now they try each amount and pay no more than they need.
- **Bots read more than five hundred more cards right,** and look over their plan once more before they play it.
- **Bots value extra turns properly** and cast Time Walk instead of holding it. After blocks they check whether an ability or a burn spell makes the attack lethal.
- **Bots find plays they never tried before:** ninjutsu from the hand, spells paid with "collect evidence" (Detective's Phoenix), saving an evoked creature (Ephemerate on Solitude), and cards that gain from an attack cast before it instead of after.
- **Bots weigh their land drop against the rest of the turn:** Urza's Saga, a land that costs no life, or keeping a land like Eiganjo in hand for its ability.
- **Bots attack with lands that wake up,** and no longer count the same land as mana and as attacker.
- **Bots use their lands and mana better:** they choose between both sides of a Pathway instead of leaving it for last, play the land that lets them animate another one this turn, use mana that only pays for instants and sorceries, and pay for a "you may pay" when it is worth it. They also expect your blocks more realistically.
- **Fixed: "Could not seat Ravi" when starting a table with bots.** Against your own Commander deck, a bot could be given a show's silver-bordered deck, which the table then refused, and pressing Start again picked the same one. Bots now only get decks that are legal at your table.
- **New cards: Thomil, the Destroyer and the Dune Secret Lair.** Thomil (a planeswalker who can be your commander) with his Lord of the Pit token, and Paul Atreides, Ducal Heir, Reverend Mother Jessica, Padishah Emperor Shaddam IV, Baron Vladimir Harkonnen, Chani, Blade of Sietch Tabr, Mohiam, Imperial Truthsayer, Muad'Dib, Prophet Foretold, Princess Irulan Corrino and Shai-Hulud. The drop's reprints can be picked with their Dune art.
- **Patch notes on our Discord:** each new update's notes are posted in #patch-notes, shortened a little (the card look lists by their titles), with a link to the full notes.
- **Thirty more cards with their own looks:** Kindred Summons (your creatures leap out between thick roots), Korvold, Fae-Cursed King (he swallows what you sacrifice), Silkguard, Nexus of Fate (a storm of light that runs backwards), Starfall Invocation, Firebender Ascension, Starfield of Nyx, Ichormoon Gauntlet, Titan of Industry (a fist of building fronts slams down), Winds of Change, God-Eternal Oketra (an arrow of violet lightning for every Zombie), Whelming Wave, Bruna, the Fading Light and Gisela, the Broken Blade (and Brisela, when they meld), Verduran Enchantress, Glóin, Dwarf Emissary, Witch of the Moors, Wrecking Ball Arm, Zombie Master, Kogla and Yidaro, Jetmir, Nexus of Revels (the light show grows with your creatures), Pip-Boy 3000, Danny Pink, Cunning Rhetoric, Spine of Ish Sah (a huge spine whips down on its target), Niv-Mizzet, the Firemind, Tragic Arrogance, Decorum Dissertation, Ethersworn Canonist and Shimmer Dragon.
- **Thirty more cards with their own looks:** Cloudstone Curio, Valkyrie Harbinger (the new Angel comes down along a golden cord), Crystalline Crawler, Lightning, Army of One (a staggered player wears pink cracks until your next turn), Struggle for Project Purity, Appa, Steadfast Guardian, Tooth and Nail (a huge horned beast pushes in), Fraying Sanity, Resurgent Belief (a window onto the stars), Rampaging Yao Guai, Ulvenwald Tracker, Uncivil Unrest, The Mightstone and Weakstone, Master of Ceremonies, Keen Duelist (the two cards face each other), The Goose Mother (more heads with a bigger X), Jolrael, Mwonvuli Recluse, Sunfall, Radstorm (a strike for every copy), Temporal Manipulation, Chulane, Teller of Tales, Syr Ginger, the Meal Ender, Nesting Dovehawk, Sovereign Okinec Ahau, Elvish Champion, Tenuous Truce (a cord between the two of you, until someone attacks), Celestial Armor, Tifa Lockhart, Hallowed Haunting and Skyhunter Strike Force.
- **Thirty more cards with their own looks:** Canoptek Spyder, Worldwalker Helm, Éowyn, Fearless Knight, Sozin's Comet (it crosses the whole sky), Prismatic Omen, Charming Scoundrel, Forgotten Creation, Nim Deathmantle, Demon of Fate's Design, Path of Discovery, Clone (the original's double steps over and becomes it), Arcbound Ravager, The Book of Exalted Deeds (the Angel rises out of its light), Rose Room Treasurer (he shoots with coins), Bumi, Unleashed, Curtains' Call (a spiked wheel on a chain, then the curtains close), Argothian Enchantress, Court of Embereth, Access Denied (a wall of hexagons, Thopters fly out), Hour of Revelation, Replenish, Yes Man, Personal Securitron (his grin flickers on), Reins of Power (golden reins pull the creatures over), Luminarch Aspirant, Charix, the Raging Isle, Vincent, Vengeful Atoner, Genesis Ultimatum (a pillar of light with a spiral of birds), Dancer's Chakrams, Divine Reckoning, Heartwood Storyteller.
- **Thirty more cards with their own looks:** Clown Car, Molten Psyche (every hand melts), Calix, Guided by Fate, Wildsear, Scouring Maw, Mirelurk Queen, Doomed Necromancer (the creature climbs out of his own grave), Composer of Spring, Queen Marchesa, Sidisi, Brood Tyrant, Wizards of Thay, Angel of Invention, Feral Ghoul, Excalibur II (brighter with every life gain), Vizier of the Menagerie, Karn's Temporal Sundering (the table splits into strips of other times), Tifa, Martial Artist, Fractured Identity (the permanent breaks like a mirror), Ozai, the Phoenix King (wings of fire at six unspent mana), Agonasaur Rex, Braid of Fire, Screeching Scorchbeast, Thundering Raiju, Zurgo Stormrender, Caesar, Legion's Emperor, Prismari, the Inspiration (the Elder Dragon breathes fire and water at once), Necrodominance, Fevered Visions, Research Thief, Tato Farmer, Wild Wasteland (a flying saucer lifts the cards off your library).
- Effects meant to play once a turn or once a game (Nog's promotion, the first creature in some armor) also play in the first ten minutes after the client starts.
- **Thirty more cards with their own looks:** Akroma, Angel of Wrath, Kaya's Wrath (a ghost blade cuts across the table; your own creatures flow to you as life), Bumi, Eclectic Earthbender, Jenova, Ancient Calamity, Mechtitan Core (five machines fly together), Polymorphist's Jest (a frog on every creature), Hajar, Loyal Bodyguard, RMS Titanic (breaks apart, Treasures pour out), Brotherhood Vertibird, Sylvan Offering, Jan Jansen, Chaos Crafter, Heronblade Elite, Outrageous Robbery, Creakwood Liege, Overcharged Amalgam, Adriana, Captain of the Guard, Angel of Jubilation, Zuko, Firebending Master (his wheel of fire grows with your experience), Storm of Souls, Stolen by the Fae, Glen Elendra Guardian, Boompile (a puff, or everything goes up), Capture of Jingzhou, Shalai and Hallar, Toph, Greatest Earthbender, Cait Sith, Fortune Teller (three slot reels), Hopeful Initiate, Engulf the Shore, Cataclysmic Gearhulk and Master Warcraft.
- **Thirty more cards with their own looks:** Howling Moon, Éomer, Marshal of Rohan (a white horse charges in; his horn sets everyone up again), Dune Chanter, Find // Finality, Morningtide's Light (your creatures go up in leaves and come back out of them), Fire Nation Turret (fifty charges make one huge shot), Tangle, Primal Command, Fury of the Horde, Majestic Genesis (the cards open like leaves on golden vines), Recon Craft Theta, Neriv, Heart of the Storm, Raphael, the Nightwatcher, Phyrexian Soulgorger, Heritage Druid, Thorn Mammoth, Undermine, The Master, Transcendent, Restricted Office // Lecture Hall, Zurgo, Thunder's Decree, Worldgorger Dragon (it swallows everything you have, and it all bursts out again), Summoning Materia, Twincast, Kellan, the Kid, Hancock, Ghoulish Mayor, Graveborn Muse, Rielle, the Everwise, Inevitable Defeat, Earthshape and Watchful Radstag.
- **Thirty more cards with their own looks:** Narci, Fable Singer, Pia Nalaar, Consul of Revival, Strong, the Brutish Thespian, Time Reversal (planets circle over the table, then run backwards), Scrapyard Recombiner, Prosperous Partnership, Winged Hive Tyrant, Norin the Wary (a puff of dust and he is gone), Iroh, Dragon of the West, Bloodtracker, Whiptongue Hydra (its tongues snatch every flyer), Marcus, Mutant Mayor, Boss's Chauffeur, Embrace the Unknown, Raubahn, Bull of Ala Mhigo, Time Spiral, Urza, Lord Protector, Titanic Ultimatum, Hanged Executioner, Anrakyr the Traveller, Calamity of Cinders (a cat of embers leaps and bursts), The Prydwen, Steel Flagship, Icy Blast, Lily Bowen, Raging Grandma, Galactus, Devourer of Worlds (the table turns to space), Berserker's Frenzy (two real d20), Linvala, Shield of Sea Gate, Celebr-8000, Keranos, God of Storms and Cacophony Unleashed.
- **The roadmap on our Discord stays current:** #roadmap is one message that is updated whenever something on it is built or added.
- **Thirty more cards with their own looks:** Sharuum the Hegemon, Steely Resolve, Benefactor's Draught, Vindictive Lich, Samut, Vizier of Naktamun, Divergent Transformations (with a few sheep), Toph, the First Metalbender, Ninja's Blades, Kamahl's Will, High Noon, Dragonlord Kolaghan, Jodah, Archmage Eternal (five mana spheres that fly into the spell he pays for), Aurelia's Fury (bigger with X), Gravespawn Sovereign, Sentinel Sarah Lyons, Urza, Chief Artificer, Primal Surge (beasts of golden light burst over the whole table), Thopter Shop, Canoptek Tomb Sentinel, H.E.R.B.I.E., Lovable Robot, Collective Blessing, Terra Eternal, For the Ancestors, Ruination, Experiment Twelve, Ball Lightning, Trudge Garden, Reality Scramble, T-45 Power Armor and Fire Lord Zuko. Also: the untapping of Time Spiral, Tezzeret the Seeker, Thousand-Year Elixir and Pip-Boy 3000 now shows its own light.
- **Another thirty cards with their own looks:** Radha, Heart of Keld, Valeria Richards, Precocious, Vihaan, Goldwaker, Incendiary Command (its sign in fire, each choice its own fire), Eladamri, Lord of Leaves, Havi, the All-Father, Jason Bright, Glowing Prophet, Planar Cleansing (everything is pulled up into the sky), Rampaging War Mammoth (two huge tusks), Phyrexian Dreadnought, Elder Arthur Maxson, Unstable Molecule Suit, Lavalanche (higher with X), Eater of Virtue, Sarah Jane Smith, Bygone Marvels, Connecting the Dots, Even the Score, Possession Engine, Chromeshell Crab (its claws carry the swapped creatures over), Wolfcaller's Howl, Nico Minoru, Runaway, Lizard, Connors's Curse, Alela, Artful Provocateur, Reenact the Crime, Abzan Ascendancy, Ezzaroot Channeler, Nekusar, the Mindrazer, Splatter Technique (a whale of paint) and Ardoz, Cobbler of War.
- **Another sixty cards with their own looks:** One, Borg Evolved (green circuits, a red eye beam), Identity Echo, The Wise Mothman (great moth wings), Arthur, Marigold Knight, Fall of the Titans, Yennett, Cryptic Sovereign, Willie Lumpkin, Postman, Marshland Bloodcaster, Hurkyl's Recall, Hunted Troll, Fire Nation Occupation, Council of Reeds, Aetherwind Basker, Tivash, Gloom Summoner, Bessie, the Doctor's Roadster, Tomik, Distinguished Advokist, Niv-Mizzet Reborn, Y'shtola, Night's Blessed, True-Name Nemesis, Dack's Duplicate, Alicia Masters, Skilled Sculptor, Wren's Run Packmaster, Rocco, Street Chef, Dominus of Fealty, Deathleaper, Terror Weapon, Franklin Richards, Ascendant, Slumbering Dragon (it wakes at five counters), Cosmic Crucible, Mona Lisa, Ever Adaptable, Ryan Sinclair, Invisible Force Field, Cryptoplasm, Wildfire (a wall of fire over the whole table), Boom // Bust, Lockjaw, Slobbering Teleporter, Ashnod, Flesh Mechanist, Data, Exploring Humanity, Call to the Grave, Vile Consumption, Crystal, Inhuman Princess, Opalescence, Suspend Aggression, Crescendo of War (a banner more every turn), Nova Flame, It's Clobberin' Time!, Essence Pulse, Turtle Van, Femeref Enchantress, Voja, Jaws of the Conclave, Kraum, Ludevic's Opus, Postmortem Professor, Seven of Nine, Tertiary Adjunct, Dynaheir, Invoker Adept, First Family, Blood Tyrant, Sedris, the Traitor King, Silver Surfer, Galactus's Herald, Zimone and Dina, The Thing and Mister Fantastic.
- **Another sixty cards with their own looks:** Sproutback Trudge, Cloud, Ex-SOLDIER, Human Torch, Invisible Woman, Putrefax, Impetuous Devils, Flame On!, Chief Miles O'Brien, Weird Harvest, Siege Rhino, Groundbreaker, Karador, Ghost Chieftain, Medusa, Inhuman Queen, Namor, Atlantean King, Beverly Crusher, Ship's Doctor, Temporal Tribulation, All Suns' Dawn, Rom and Leeta, Unlikely Pair, Poet's Quill, Basic Conjuration, Power Pack, Saruman of Many Colors, Tawnos, Solemn Survivor, Thought Sponge, Feldon, Ronom Excavator, Glacial Crevasses, Blistering Firecat, Commander William Riker, Faith Healer, Worf, Son of Mogh, Julian Bashir, Frontier Doctor, On the Shoulders of Giants, Sonic the Hedgehog, Ro Laren, Double Agent, Mondo Gecko, Minsc, Beloved Ranger, Tom Paris, Risk-Taker, Zevlor, Elturel Exile, Spot, Felis catus, Black Bolt, Inhuman King, Geordi La Forge, Innovator, Sek'Kuar, Deathkeeper, Lightning Serpent, Hell's Thunder, Captain Janeway, Endgame, Madame Vastra, Ambassador K'Ehleyr, Ultimate Nullification, Zirilan of the Claw, Thunderkin Awakener, Ensign Harry Kim, Operations, Mikey & Mona, Mutant Sitters, Dr. Pulaski, Cynical Clinician, Sage of the Inward Eye, Cmdr. Troi, Outgoing Empath, Chromium, the Mutable, Jean-Luc Picard, Luminary, Negative Zone Portal, Giant Solifuge and Ezri Dax, Newly Joined.
- **Crescendo of War:** ranks of knights and riders march past in the haze, more of them with every strife counter.
- **Fifty-nine more cards with their own looks:** Saw in Half, Teferi's Ageless Insight, Seize the Spotlight, Enduring Tenacity, Neyith of the Dire Hunt, Tibalt's Trickery, Amulet of Vigor, Magda, Brazen Outlaw, Forensic Gadgeteer, Silent Hallcreeper, Homunculus Horde, Auton Soldier, Sakashima the Impostor, Brainstealer Dragon, Pain for All, The Mindskinner, Strength of Will, Tiller Engine, Mjölnir, Hammer of Thor, Matoya, Archon Elder, Uchuulon, Dancing from Dark to Dawn, Pact Weapon, Thieving Amalgam, Elvish Mariner, Necklace of Girion, M.O.D.O.K., Vraska, the Silencer, Profane Transfusion, Starving Revenant, Brilliant Wings, Errant and Giada, Windshaper Planetar, Niv-Mizzet, Guildpact, Super-Skrull, Guinan, Ancient Advisor, Dragon Man, Reformed Robot, Tuvok, Chief Tactical Officer, Vic Fontaine, One Night Only, Tocasia, Dig Site Mentor, Madrush Cyclops, Kes, Evolving Telepath, B'Elanna Torres, Scrapper, Stonebrow, Krosan Hero, Jiwari, the Earth Aflame, Lu Bu, Master-at-Arms, Henry Wu, InGen Geneticist, Valentin, Dean of the Vein, Gumdrop Poisoner, Starscream, Power Hungry, Blitzwing, Cruel Tormentor, Murderous Rider, My Precious, Mayor of Avabruck, Virtue of Loyalty, Virtue of Strength, Jerren, Corrupted Bishop, King T'Challa and Decadent Dragon.
- **Triggers are easier to see:** the streams of light and blood from one card, graveyard or player to another keep a good size, also from small creatures, and rings, gems and weapons in the card looks hang still.
- **Sixty more cards with their own looks:** Harmonic Prodigy, Tataru Taru, Prismari Command, The Reality Chip, Deflecting Palm, Forge Anew, Amphibian Downpour, Insatiable Avarice, Atsushi, the Blazing Sky, Palantír of Orthanc, Agatha's Soul Cauldron, Elven Chorus, Baleful Mastery, Horizon Explorer, Felidar Sovereign, Twinning Staff, The Skullspore Nexus, Insurrection, Angel's Grace, The Locust God, Kazuul, Tyrant of the Cliffs, Multani, Yavimaya's Avatar, Aven Interrupter, Wound Reflection, Stormfist Crusader, Airbender Ascension, Super State, Warden of the Grove, The Council of Four, Sepulchral Primordial, Stuffy Doll, Deep Gnome Terramancer, Orthion, Hero of Lavabrink, Sceptre of Eternal Glory, The Chain Veil, Samwise Gamgee, Alandra, Sky Dreamer, Harsh Mentor, Flesh Duplicate, Worldsoul's Rage, Inga and Esika, Throne of the God-Pharaoh, Aerial Extortionist, Kaervek the Merciless, Cemetery Tampering, Nirkana Revenant, The Lord of Pain, Anzrag, the Quake-Mole, Hermes, Overseer of Elpis, Angel of Indemnity, Berserk, Restoration Seminar, Tempting Contract, Ninja Pizza, Shang-Chi, Master of Kung Fu, Prisoner's Dilemma, Ludevic's Test Subject, Marang River Regent, Invasion of Gobakhan and Yavimaya Bloomsage.
- **Thirty more cards with their own looks:** Captivating Crew (a rope hauls the creature over), Karametra, God of Harvests, Vona's Hunger, Coin of Mastery, Traxos, Scourge of Kroog (an iron dragon's head creaks up), Scroll of Fate, Spectral Deluge (a ghostly wave rolls over the table), Kitesail Larcenist, Hunted Horror, Guardian Scalelord, Endless Evil, Bilbo's Ring, Pinnacle Emissary, Containment Priest, Minn, Wily Illusionist, Nightshade Harvester, Hexhaven Invigorator, Sauron's Ransom, Sisay, Weatherlight Captain (the ship's wheel turns and calls a legend), Mm'menon, the Right Hand, Gollum, Obsessed Stalker, Agent Venom, Roar of Resistance, Sadistic Shell Game, Yasharn, Implacable Earth, The Vision, Burning Earth, Detective of the Month, Sanctum Lurker and Court of Bounty.
- **Thirty more cards with their own looks:** Swordsman's Steel, Leader, Super-Genius, Tome of the Guildpact, Liliana the Repentant, Smirking Spelljacker, Vendilion Clique, Prime Speaker Vannifar, Dromoka's Command, Dragonlord Ojutai, Thrilling Encore, Debtors' Knell (a bell, green light, and a shadow steps out as the creature), Sting, Bilbo's Sword (glows brighter with more enemies), Epic Fight, O-Kagachi, Vengeful Kami, Gollum, Scheming Guide, Loki, Lord of Misrule, Construct a Cosmic Cube (the seventh counter bursts it over the whole screen), Frodo, Sauron's Bane, Rootpath Purifier, Vraska, Soul of Stone, Donna Noble, Nightmare Lash, The Wondrous Wasp (tiny to full size), Early Harvest, Infinite Guideline Station, Magus of the Mirror (both lives stream through the mirror and it breaks), The Lord of the Eagles (the eagles' shadows cross the table), Beguiler of Wills, Exquisite Archangel (she goes up in light and it is dawn) and Baron Helmut Zemo.

## Version 2026.12.30.1944 · December 30, 2026
- **Seasons have season admins:** only they can pick the season for a table or Quick Play, change it and run its rounds, so nobody spoils its standings by accident. Each season can have several. Whoever plays at one of their season tables is in the season from then on; the season's form has a new Players page to name season admins and take players out.
- **Bots attack when it is free and take their wins:** a win this turn always beats a win next turn, every attack in reach is compared, and planeswalkers get attacked and burned.
- **Bots understand far more cards:** hundreds of cards with rules of their own, ward, Auras, Equipment, fights, what planeswalkers, vehicles and lands do on the side, and what a card costs them. A card they don't fully understand is no longer treated as worthless.
- **Bots handle lands and mana better:** they know which lands enter tapped, count fetch lands, pay life only where it is worth it, and choose colors by what the card does with them.
- **Better order in a bot's turn:** what helps the attack is cast before it. Creatures only come first for haste if they really get it: with Ragavan on the table every creature counted as hasty.
- **Bots look again properly after drawing a card:** cards they had never judged were left out of the second look.
- **Fewer pointless plays:** no spells for X = 0, no removal without a target, no hand discarded for nothing, and discards take the least useful card instead of a land.
- **Patch notes in the game are easier to read:** each update is sorted into sections (bots, card looks, cards and rules, decks ...) that you can fold and open, with colored tags for new, changed and fixed. Long card lists show their beginning first; Show all opens the rest.
- **Settings during a game:** the note "Waiting for other players to decide on a mulligan" no longer covers the settings or profile window.
- **Deck builder:** the deck check works as soon as you are logged in. It could answer "Log in first" until you had opened the Play page.
- **Thirty more cards have their own looks:** Sakashima of a Thousand Faces (red cords and pale masks in dark blue smoke), Anim Pakal, Thousandth Moon (a magenta sun; the Gnomes come together out of stone), Full Throttle, Kogla, the Titan Ape (a huge fist slams down), Chromatic Orrery (five coloured spheres on silver rings), Agate Instigator, Cavern-Hoard Dragon (dark wings, fire and a wave of coins), Heliod's Intervention (spears of light, stronger with X), Gogo, Mysterious Mime (both cards make the same moves), Life's Legacy (a tree with a golden fruit for every card), Momentous Fall, Temporal Mastery (an hourglass whose water runs upwards), Ascend from Avernus, Aetherspouts (a waterspout takes each attacker), Nuclear Fallout, Ogre Battledriver (a whip and lightning), Commit // Memory, Devilish Valet, Tidespout Tyrant, V.A.T.S. (green targeting frames, then the shots), Woodland Bellower, Nuka-Nuke Launcher (a small mushroom cloud), Recurring Insight (a huge violet eye full of stars), Zurgo and Ojutai, Invasion of Ikoria // Zilortha, Apex of Ikoria (green and pink crystals), Saryth, the Viper's Fang, Commandeer (the spell rolls to your side in a crystal ball), Scheming Symmetry, Font of Mythos and Irma, Part-Time Mutant.
- **And thirty more:** Overseer of the Damned (dark wings in cold fog; its Zombies climb out), Vizier of Many Faces, Lost Jitte (the blade lights up with each charge), Mission Briefing, Pile On (every helper sends a streak, then the burst), Mist-Syndicate Naga, Necrotic Hex (sickly fog over the whole table; the sacrificed creatures sink into it), Dogged Detective, Master of Death, Intellect Devourer (clawed legs under the card, pink feelers), Unshakable Tail, Final-Word Phantom, Dream Eater (black hair creeps in from all sides), Case of the Shifting Visage (a sheet of sketched faces), Soul Diviner, Lazav, the Multifarious, Counterpoint (the spell cracks and bursts like glass), Watcher of Hours (dark wings before a golden clock wheel), Marvo, Deep Operative (octopus arms), Charnel Serenade (a rotting hand breaks out of the ground), Ransom Note, Eon Frolicker, Foreboding Steamboat (the steamer with its lit windows takes the creatures aboard), Copy Catchers, Archdruid's Charm (a golden tree in green fire), Tribute to the World Tree, Borne Upon a Wind, Kindred Dominance (the chosen type stays outlined in red, the rest falls), Sanctum Weaver and Champion's Helm.
- **Thirty more on top:** Imperial Recruiter (a scroll unrolls and the found card flies out), Valley Floodcaller (a storm wave behind the card), High Fae Trickster, Yawgmoth, Thran Physician (a blood-red window; sacrifices are drawn into a red crystal), Mesa Enchantress (floating porcelain), Descent into Avernus (the table's edge glows, fire rains on everybody), Bear Umbra (a bear of green light), Moraug, Fury of Akoum, Excalibur, Sword of Eden (the sword comes down in the middle of the screen), Training Grounds, Nyxbloom Ancient (golden roots and star blossoms), Torbran, Thane of Red Fell (one heavy blow of the axe), Enchantress's Presence, Setessan Champion, Great Train Heist, Nezahal, Primal Tide (a huge maw rises out of deep water; it dives and surfaces again), Augur of Autumn, Silent Arbiter, Revel in Riches (winning with ten Treasures: coins over the whole screen), Dreamtide Whale, Akroma's Memorial (two great stone wings), Magus of the Wheel (all hands are swept onto the wheel), Notion Thief, Captain Lannery Storm, Wheel of Misfortune, Zopandrel, Hunger Dominus (two mantis blades), Neheb, the Eternal, Conqueror's Flail, Nuka-Cola Vending Machine and Staff of Compleation.
- **And thirty after those:** Dolmen Gate (a stone gate with a summer sky behind it; daylight closes over your attackers when damage is prevented), Pollywog Prodigy, Priest of Forgotten Gods (sacrifices run into a dagger as blood), Glissa Sunslayer (one look for each thing her hit can do), Wave Goodbye (a huge wave over the table takes the creatures with it), Reverberate, Fauna Shaman (animal spirits), Concordant Crossroads, Obscuring Haze, Lae'zel, Vlaakith's Champion, Caduceus, Staff of Hermes, Simulacrum Synthesizer, Patriarch's Bidding, Seize the Day, Springleaf Parade, Relentless Assault, Fiery Confluence (three lava streams, then what you chose), Feldon of the Third Path, Quantum Misalignment, Metalwork Colossus (two giant bronze fists slam down), Oversold Cemetery (its gate creaks open in your upkeep), Reforge the Soul (all hands burn, the new cards fly out of the fire), Soul of the Harvest, Allosaurus Shepherd, Kinnan, Bonder Prodigy, Gwenna, Eyes of Gaea, Ondu Spiritdancer, Knuckles the Echidna (winning with him: emeralds over the whole screen), Painful Truths and Jin-Gitaxias, Progress Tyrant (his claw pulls the copy out of your spell and crushes theirs).
- **Another thirty with their own looks:** Cryptbreaker, Urabrask the Hidden (his furnace heats your creatures and presses theirs down), Power Fist (it punches in from both sides), Aurelia, the Law Above, Taunt from the Rampart (a burning sky full of arrows), Jace's Archivist, Hellkite Courser (your commander drops out of the dragon's fire), Meren of Clan Nel Toth, Teferi's Puzzle Box, Smuggler's Copter, Mutational Advantage, Hostage Taker (her rapier stops at the hostage's throat and drives it off), Doomwake Giant, Sire of Seven Deaths (seven arms unfold from behind the card; its ward grabs at you), Generous Plunderer, Winged Boots, Aerith Gainsborough, Cybermen Squadron (rank after rank of blue lights), Bootleggers' Stash, Everybody Lives!, Volatile Stormdrake, Illustrious Wanderglyph, Perplexing Test, Sudden Spoiling (rain washes the colours out of their creatures), Silverback Elder, Atomize, Weaver of Harmony, Halana and Alena, Partners, Dragonhawk, Fate's Tempest (a whirlwind carries the exiled cards off) and Jacked Rabbit (the club grows with X).
- **Bug reports go to our Discord:** every report from the bug button now also shows up as a post in #bug-reports, with what you wrote, the game version and the turn. No names and no screenshot are posted.
- **Five more foils:** Confetti, Gamma (a surge in glowing green), Halo, Ripple and Spiral (round, like the old foils), in the deck builder's card options. And on borderless, full art and extended art cards the shine no longer shows the outline of a frame they don't have
- **Automatic mana payment and converge:** a cost like {2/G} is paid with other colors too when the card counts them: Wildgrowth Archaic for {B}{W} and {G} is a 3/3, two Forests made it a 1/1. With it in play, your other creature spells are paid with the most colors as well. This is for you and for the bots.
- **Deck builder:** the arts in the card options load much faster, also when you change the art of many cards in a row. They used to wait behind the pictures of every card you had looked at before

## Version 2026.12.29.2233 · December 29, 2026
- **The server no longer freezes when somebody can look at the top card of their library** (Assemble the Players, Courser of Kruphix and similar): while another player paid for a spell, the game and that player's screen could wait for each other for ever.
- **Play page:** "Starting Standard against AI..." no longer stays at the bottom of the page after the game. Other progress messages there go away once you leave the page.
- **Foil cards:** make any card of your deck a foil in the deck builder (click the card, card options): Traditional, Etched, Surge, Galaxy, Fracture, Oil slick or Colour pop. The light gathers on the main figure of the artwork and runs along the painted shapes, and it follows your mouse. Everyone at the table sees your foils. Settings, Graphics, Foil cards turns them off
- **New looks for Edgar Markov and The Ur-Dragon:** Edgar enters with bats, his rose window and his sword; his Vampires rise out of blood, and his goblet pours for them when he attacks. The Ur-Dragon opens a starry nebula, spreads bronze wings and breathes all five colours; when your Dragons attack, their shadows sweep over the table and leave you the cards.
- **Eminence without the cut-out figure:** when an eminence commander's ability works (The Ur-Dragon, Edgar Markov, The Ur-Sphinx...), only mist and light in its colours well up; no figure over the card any more.
- **Importing a deck:** a long message no longer stretches the import window off the screen. Moxfield and Archidekt links now work in the browser version too.
- **Bots plan the start of combat:** a bot can let its own trigger there happen first and use an ability after it, before attacking (Emperor of Bones exiles a creature, then brings it into the attack). From a graveyard it looks at the best card first, not the first one listed.
- **Automatic mana payment** spends the color a spell asks for when your lands make it: Court Hussar keeps its {W}, Firespout gets {R} and {G}, adamant its three of a color. It never pays life for that. Bots pay the same way.
- **Bots choose removal targets by what a card does**, not by its size, and compare a second target before deciding. With landfall cards they now consider playing the land first to pay for a bigger spell (Mossborn Hydra with two lands out and one in hand).
- **Bots understand more cards:** madness, storm, foretell and plot, coin flips and dice, cards waiting in exile, and only the side of a double-faced card that is in play. A bot also takes a spell back when its targets run out, instead of trying forever.
- **Bots use their thinking time better:** once a bot saw a win two turns ahead, it spent most of its time asking every plan for that win. Now at most half of the time left goes there, and the rest plays the plans out.
- **Bots aim harmful abilities at you, not at themselves:** more than 200 abilities that destroy, damage, bounce or tap a target were taken for helpful ones (Star Athlete, Reflector Mage, Oko), so a bot short of time could pick its own best creature. Sneak Attack now counts each creature in hand for one attack only.
- **Bots sit on their cards less:** when doing nothing and a useful play come out nearly the same, a bot now makes the play, unless it would use up the mana for an instant it can really cast. Cards that turn over once (Tamiyo, Inquisitive Student) are no longer worth more in its hand than on the table.
- **Bots read cards more completely:** "if" conditions, extra costs, whose turn it is and how often a trigger really goes off now count. Mana they have to spare is cheap, so they use Food, equipment and land abilities more. They know what a spell against attacking creatures (Rebuke) is worth while it is still in hand.
- **Bots take free damage:** when two turns come out nearly the same, a bot now plays the one that deals more damage, in two-player games. It casts Slickshot Show-Off before combat and attacks with it, but still stays home when an attack costs it something (Royal Assassin).
- **Bots use lands that do more than make mana:** a bot now weighs playing Library of Alexandria before an ordinary land, and uses such lands at the end of your turn.
- **Bots find their lands:** a bot always takes the land when your card lets it search (Field of Ruin), no longer cracks a fetch land that has nothing left to find, and plays the land that really makes mana first. Windswept Heath, Wooded Foothills and four more fetch lands now count as lands with mana.
- **Bots read more lasting effects:** Damping Sphere, Drannith Magistrate, Opposition Agent, Defense Grid and similar cards are now judged by what they stop in both decks.
- **Bots know what a counterspell stops:** Mental Misstep, Spell Snare, Red Elemental Blast and many more are kept for the spells they can really hit, and Force of Negation, Mana Leak or Daze are understood as answers for the other player's turn.
- **Bots understand about 160 more lasting effects:** cards that grow with their own counters (Door of Destinies, Beastmaster Ascension), a price for every attack (Sphere of Safety), creatures that have to attack, rules for everybody (the Archetypes), other ways to pay for spells (Omniscience), copies of creatures in a graveyard (Body Double), and soulbond pairs.
- **Bots understand about 510 more cards with rules of their own,** most of them from the event and Commander decks: effects that count what happened this turn, the best of the top cards, a commander still in the command zone, damage split over several creatures, goaded or unblockable creatures, copies, cards turned over from the library, becoming the monarch, countered or stolen spells, emptied graveyards, and Auras and Equipment that move.
- **Bots use lands outside their hand:** a land they may play from the graveyard, from exile or off the top of the library counts as their land for the turn, and they think again when such a card turns up in the middle of it.
- **Bots know that Court Hussar stays** when their lands can pay the white mana it asks for, and the same for other creatures that ask for a color.
- **Table layout profiles:** a new profile gets the name you type, and there is a Rename button. Your profiles now belong to your account and come along to every PC. What you move stands in the same place at every player count, and a changed size is kept.
- **EDHREC's numbers come back by themselves:** when the file with them is missing on your PC, the game downloads it again instead of waiting for the next weekly list.
- **Quieter server after an update:** the power of the ready-made Commander decks is kept, and only worked out again when the ratings or the cards changed. Until now every update cost it about 25 minutes of work.
- **Double-faced cards on the stack** show the side that was cast (The Prismatic Bridge, disturb), and so do the abilities of a back side. The other side is shown beside it on hover.
- **Undoing a land's tapping:** a land that makes two mana no longer untaps once you have spent one of them. The Undo button (Ctrl+Z) no longer gives a land back whose mana already paid part of a cost; while you cast a spell it cancels the whole cast.
- **Two targets that must fit together:** Cannibalize, Barrin's Spite, Incriminate, Run Away Together, Modify Memory, Rivals' Duel and others like them can only be cast when a matching pair is there, and only creatures with a partner can be picked. A bot could hang the game on Cannibalize.
- **8 more cards now do what they say:** Hellfire (3 damage to you even when nothing died), Hellcarver Demon (the six cards are exiled, not left on the library), Raving Oni-Slave (your own Demons only, and any kind of Demon), Molten Man, Inferno Incarnate (your own Mountains only), Swarmyard Massacre and March of the Droids (your own creatures and Droids only), Mercadia's Downfall (the defender's lands only), Nicol Bolas, God-Pharaoh (+1 exiles each card once).
- **12 more cards now do what they say:** Cut the Tethers (the Spirit's owner pays, not whoever controls it), Lavalanche and Heart of Bogardan (a planeswalker you target takes the damage itself, not its controller), TIE Silencer (only the defending player's creatures), Kindle the Carnage (the first discard is not optional), Lightning Dart (its damage can be prevented), Justice, Baki's Curse, Boros Fury-Shield and Force Drain (they are the source of their own damage), Rivals' Duel (no error when one of the two creatures is gone) and Extract Brain (exactly X cards).
- **8 more cards fixed:** Boreas Charger puts the Plains you pick onto the battlefield (and reveals the cards), Cartographer's Hawk only triggers on combat damage, Armored Skyhunter can hand its Equipment to a creature with shroud, and Channeled Force, Drillworks Mole, Ghost of Ramirez DePietro, Mutated Cultist and Renegade Silent work without a target when the card says "up to one".
- **The Foretold Soldier** leaves the battlefield when it is exiled after dealing damage. It was in exile and still on the table at the same time.
- **Lavabrink Floodgates** no longer causes an error when its upkeep question is closed without an answer: nothing happens to its counters.
- **13 more cards now do what they say:** Acolyte's Reward (the damage goes to the second target), Blind Fury (doubles only damage to creatures), Great Oak Guardian (untaps the target player's creatures), Island of Wak-Wak (power becomes 0, not toughness), Kaya, Spirits' Justice (only your own token), Monoxa, Midway Manager (from 4 and 5, not 5 and 6), Occupation and Outbreak (only until end of turn), Reverberation (only that spell's damage), Spinal Embrace (life equal to toughness, only if you sacrifice it), Steel Squirrel (only your own rolls of 5 or more), Wake to Slaughter (only your graveyard), Wild Shape (Turtle, Spider or Elephant, not Human).
- **25 more cards now do what they say:** Perforating Artist and Nicol Bolas, the Deceiver (every opponent has to pay or lose life, not just the first), Fall of the Thran (a single land card comes back too), Verge Rangers (lands from the library only while an opponent has more lands), Declaration in Stone (tokens give no Clues), Mezzio Mugger (your library too), Disorienting Choice (the lands enter tapped), Illumination (its controller gets the life), Devastating Mastery, Demonic Junker, Synthetic Destiny, Boneyard Parley, The Day of the Doctor, The Aesir Escape Valhalla, Feast of Worms, Oddly Uneven, Radiant Epicure, Rust Elemental, Bomb Squad, Word of Undoing, Umbilicus, Celestial Mantle, Vortex Elemental, Vault 101: Birthday Party and Journey for the Elixir.
- **24 cards now do what they say:** Mind Swords (its caster exiles too), Ransack (you choose, not your target), Reap Intellect (also takes copies from the hand), Ashiok, Nightmare Weaver (the creature stays a Nightmare), The Animus (the copy lasts until your next turn), Professor Onyx (seven times, not six), Strongarm Tactics (an empty hand loses 4 life), Dermoplasm, Avatar Destiny, Queen Kayla bin-Kroog, Unerring Sling, Landslide, Rite of Consumption, Thought Dissector, Gremlin Mine, Grave Sifter, Coils of the Medusa, Collision of Realms, Plague of Vermin, Quiet Speculation, Regna's Sanction, Eye of Singularity (it also leaves face-down creatures alone), Kiku's Shadow and Darth Tyranus.
- Effects that aim at a spell on the stack now hit it in games: Reiterate, Deflecting Swat, Mystic Snake, Glen Elendra Archmage, Spellskite, Narset's Reversal, Galvanic Iteration, Defiler of Dreams, Unbound Flourishing, Torrential Gearhulk, Archenemy's Charm.
- **Server log shows what a connection did:** refused messages (unknown, malformed, too large, too many login tries) are logged, and every disconnect line sums up the session (how long, messages by type).
- **Admin page, accounts:** everyone in sections (online, logged in, away for 30 days, never logged in), with a search, filters and sorting. Password, email, admin, invite code and delete are in each row's ⋯ menu; making someone an admin asks first, and a new invite's code is copied by itself.
- **Bots use convoke, delve and improvise:** they can pay for a spell with their creatures, their graveyard or their artifacts; before, they tapped their lands and took the spell back.
- **Bots understand about 6,000 more cards:** lasting effects such as doubled damage, extra tokens, "can't attack" and cheaper spells; spells and triggers with explore, connive, suspend, echo, saved-up counters, battles, Class levels, spacecraft and more; the Ring, dungeons and the initiative, damage prevention, Auras and Equipment with special rules; and more than 900 cards with rules of their own.
- **Bots play fairer and waste less:** they no longer take the cards in your hand into account when deciding whether to counter a spell; they cast ramp and card draw instead of sitting on open mana, attack with creatures that get haste from another card, fetch the land from your Path to Exile, and use removal on a blocker before attacking when that pays.
- **Bots plan with what a card really costs them:** a card cast for less (warp, dash, evoke, affinity, cost reducers) is now weighed together with the rest of the hand. Bots can also act between their own "at the beginning of combat" triggers and their attack.
- **Bots tap your attackers in time:** Icy Manipulator, The Wondrous Wasp and the like are used before you attack, not after. A bot in a defensive role no longer sees being hit as an improvement. When bots count who wins the race, they know menace, unblockable creatures, fear and protection.
- **Bots get stuck in thought less often:** looking ahead no longer runs in circles over hybrid mana, Pact of Negation, some flashback costs and Nethergoyf, and an error in it no longer eats the whole thinking time. They also compare more values of X, use Lim-Dul's Vault properly and share out life totals sensibly with Reverse the Sands. If one still thinks without end, it is given up after a minute and the bot plays on simply for that turn.
- **Bots judge their opening hand by its first four turns:** they play them out ahead with the hand and keep it when it makes its land drops (mana creatures and artifacts count too) and has one or two good plays; seven lands or no land go back. The cards for the bottom are chosen the same way. It takes them about four seconds, and they begin while you look at your own hand.
- **A hint at tables of four or more:** whoever opened the table sees that a left-click on a seat adds an AI and a right-click closes it.
- **Imprint is always your choice:** Chrome Mox, Isochron Scepter, Mimic Vat and every other "you may exile a card from your hand" ask first, with Decline, even with only one possible card.
- **"You may" with a price always asks:** Sarulf, Realm Eater, Elfhame Sanctuary, Ophidian, the Gustcloak creatures, Tetravus and others were said Yes to for you. So do Aether Vial, Powder Keg, Smokestack and Instrument of the Bards before another counter goes on.
- **Effect pictures, a new graphics setting:** High, Medium or Low (Settings, Graphics). Medium looks almost the same and needs a quarter of the graphics memory; Low is softer, for weak graphics cards. The browser version starts with Medium, and with very many effects in one game some cards there play a simple one, so it should not run out of memory; the game tells you when that happens and offers the lower setting.
- **Big mana costs are on from the start:** the cost to pay now stands big above your hand cards. Switch it off in Settings, Gameplay; if you switched it off before, it stays off.
- **Power of very large decks:** decks of 200 cards and more (as Whtz, the Bibliophile allows) get a power rating too, counted per 100 cards.
- **One stuck game no longer freezes the server:** when a game gets lost in a calculation (as with the Doubling Cubes on Dec 25), everybody else plays on. The calculation is given up after 30 seconds and the game goes on; only when that doesn't help is that one game ended, without a winner.
- **Your settings are safe:** a settings file on your PC that lost its contents no longer replaces the settings kept with your account; the account's are put back.
- **Six more meme emotes:** Random bullshit, go! (Yahenni), Dramatic turn (Chatterfang), Confused math (Mizzix), Draw 25 (Jace), Hide the pain (Feldon) and Cheers (Edgar Markov). This is fine now says so in a speech bubble; the words are drawn by the game, sharp at every size.
- **New meme emote, No touchy!:** Huatli as the fussy emperor, in her silver helmet.
- **No. and Everybody draws! repainted** in the meme style of the others: Finneas closer to the original drawing, Selvala less realistic.
- **And six more meme emotes:** They don't know (Baral), Me when they explain their combo (Charix as the confused Mr. Krabs), One does not simply (Gideon), No. (Finneas as Bugs Bunny), Absolute cinema (Urza) and Surprise (Basri Ket).
- **Six more meme emotes:** Not sure if bluffing (Sorin), You get a card! (Selvala), Finally, a worthy opponent (Ajani), Ah shit, here we go again (Teferi), Evil Kermit (Liliana) and Trade offer (Ob Nixilis, with its red badge).
- **Five more meme emotes:** That wasn't very cash money of you (Zilortha), Ight imma head out (Sarkhan Vol), Is this a combo? (Jace), But that's none of my business (the Gitrog Monster) and Eldrazi. (Tamiyo as the Ancient aliens guy), their words as classic meme subtitles.
- **New emote, Random target** (under Chance): a goofy arrow spins in the middle of the table and stops on a random opponent who is still in the game, for random attacks; everyone sees the same pick, and the log names it.
- **The emote window has two tabs:** Emotes and Memes; it opens on the tab you used last.
- **Memes close on a click:** click anywhere and a meme emote fades away at once; the click still counts on the table.
- **Random bullshit, go! is Ral Zarek now**, flinging real Magic cards; **Hide the pain** has two pictures and Feldon sits in a study with books, no laptop.
- **Think about it is animated now:** Kaya taps her temple twice with a slowly growing smirk, in a fantasy street, as the Roll Safe gif (she replaces Norin).
- **Everyone sees your deck's custom artworks:** your opponents and spectators now see the custom pictures you chose, on your cards only (battlefield, stack, graveyard, exile, commander, portrait). A card of the same name in someone else's deck shows their picture, no longer yours. "Custom card art" off in the settings still shows printed cards.
- **Strixhaven has a theme of its own**, beside its five colleges: dark walnut, armillary brass, parchment edges and teal glass beads, played on the study desk (Profile, Theme).
- The Witherbloom table's cauldron: the green brew fills the pot now and lies behind its rim.
- **No more small freeze every 15 seconds:** the menu went on changing its background picture behind every game. It holds still now while you play (Windows and browser).
- **Smoother effects:** the loading screen now also prepares what the decks' removal spells, board wipes, mechanics and counters show, and every effect's shader, so nearly nothing is loaded or compiled as an effect first plays. The cards hit by a board wipe are spread over a few frames.
- **Card looks reworked after the review:** a dead dragon climbs out of the ground for Grave Betrayal; Tiamat, Ramos and Scion of Draco have far bigger wings, moving necks and real streams of fire or mana; Everything Comes to Dust ends in a golden shockwave; Spit Flame breathes real fire; Blue and Green Sun's Twilight tint the table; smaller fixes on Hunting Velociraptor, Hushbringer, Long-Range Sensor, Oblation, Prosperous Bandit, Two-Headed Hellkite and Assemble the Players.
- **Eight hundred and ninety-nine more cards have their own looks:** Invasion of Fiora // Marchesa, Resolute Monarch (a wine-red wipe, a venomed blade), Archangel Avacyn // Avacyn, the Purifier (white wings and her sign, then red wings and fire), Aclazotz, Deepest Betrayal // Temple of the Dead (bat wings in a night storm, a stone totem that lights up), Avatar Aang // Aang, Master of Elements (water, fire, earth and air round him), Memnarch (steel legs from under the card), Venat, Heart of Hydaelyn // Hydaelyn, the Mothercrystal, Edgar, Charmed Groom // Edgar Markov's Coffin (the coffin closes, fills and opens), Bloodline Keeper // Lord of Lineage (a blue moon, a cape, bats), Henrika Domnathi // Henrika, Infernal Seer, Voldaren Bloodcaster // Bloodbat Summoner, Voldaren Pariah // Abolisher of Bloodlines, Vincent Valentine // Galian Beast, Heliod, the Radiant Dawn // Heliod, the Warped Eclipse, Serah Farron // Crystallized Serah, Wedding Announcement // Wedding Festivity (a wax seal per invitation), Bramble Familiar, Blex, Vexing Pest, Brightcap Badger, Scheming Silvertongue, Monster Manual, Skycoach Conductor, Diviner of Victory, Connive // Concoct, Howling Mine, Spell Swindle, Glasspool Mimic, Gravecrawler, Aggravated Assault, Combat Celebrant, Staff of Domination, Flameblade Angel (fiery wings, a slash of flame back), Encounter the Unknown (a flash in a crimson nebula), Georgiou, Terran Emperor (golden pillars), Grand Nagus Zek (his staff knocks, coins jump), Dralnu, Lich Lord (a burning sky, dark fire on the graveyard), Steelshaper Apprentice (blades growing like grass), Repulsor Bots (the swarm shoots past), Sands of Time (the hourglass turns over each upkeep), Wesley Crusher, Starfleet Cadet (weightless rubble), Immard, the Stormcleaver (blue lightning), Sokka and Suki (his drawn plan, her fans), Porphyry Nodes (a pit under the weakest creature), Shriveling Rot (acid fog), Hair-Strung Koto (a string plucked with each tap), Thranduil, the Elvenking (bare trees in moonlight), Aloy, Savior of Meridian (a scanning net), Sulu, Space Swashbuckler (three fencing thrusts), Luminous Angel (white wings, a spear with a sun), Q, Stacking the Deck (shuffled cards, copies flipping out), U.S.S. Reliant, From Hell's Heart (creatures return through its red beam), Frostbite Pyromental (a star of ice that shatters), Whetstone (the wheel grinds cards off), Descent into Madness (a stair that goes deeper), Null Summoner (ghostly hands take the card), Archdemon of Unx (fleshy wings, a Zombie claws up), The Destruction of Praxis (the moon breaks apart), Tasha Yar, Out of Time (crossing phasers), Sarek, Federation Ambassador (red gems light up), MACO Strike Team (a red marker, an Officer beams in), Ashaya's Enduring Bond (a horned shape in green mist), Vindictive Triumph (a rainbow burst, pink threads), Mega Flare (a dragon's shadow when kicked), Gravestorm (a violet storm over a grave), Tower of Fortunes (lightning in the blue tower), U.S.S. Stargazer, Here and There (the ship in two places at once), Silent Sentinel (dark wings, a lion's roar), Yurlok of Scorch Thrash (mana flames for everyone), Hawkeye, Avenging Archer (his arrows), U.S.S. Enterprise-C, Time-Tossed (out of a rift in time), U.S.S. Farragut, Bold Explorer (a flyby, transporter beams), Zinnia, Valley's Voice (patchwork wings), Overflow Submatrix (green circuits), K'Vort-Class Raider (decloaking), Spider-Man, Web-Spinner (webs), Stronghold Arena (banners), Magmablood Archaic (lava and a vein for each colour), Meek Attack (a giant's foot), Jefferies Tube (a tunnel of blue lamps), Captain America, Steve Rogers (through the glass), Mr. House, President and CEO (green screens), Love on the Battlefield (two lights winding round each other), Death Pits of Rath (dragged down into the tar), Radiant, Archangel (white wings, a halo), Khan, Vengeful Heart (fire and ice), Captain James T. Kirk (a punch in desert dust), Bloodbraid Marauder (two red slashes), Wondrous Revival (figures out of the smoke), Reg Barclay, Fidgety Fantasist (the holodeck's grid), Captain America, First Avenger (his shield, the Equipment thrown and caught), Heaven // Earth (burning rocks for the flyers, lava for the rest), Titan Hunter (her chainsword), U.S.S. Prometheus, Prototype (it splits into three), Mantle of the Wolf (a wolf made of night sky), Epochrasite (a shell of light with time marks), Captain Jean-Luc Picard (the bridge lights up, Officers beam in), Heroic Return (the graveyard breaks open), Explosive Getaway (the saved card races off on fire), Draconic Intervention (a pink breath sweeps the table), Inexorable Blob (slime and skulls; a lump becomes the Ooze), The Flesh Is Weak (steel plates close over your creatures), Urza's Sylex (a white nova out of the bowl), Hallowed Respite (a rose window and candles), Captain America, Team Leader (his shield bounces to each new Hero), Gibbering Descent (a warped scream), Scientist Supreme of A.I.M. (two green tanks; abilities scanned and doubled), Momo's Heist (Momo glides off with the artifact), Repurposed Enforcer (red cape, cold blue light), The Filigree Sylex (a golden bowl filling with oil that swallows cards), Smoldering Stagecoach (burning wheels, two swirls of fire waiting for your spells), Serpent's Soul-Jar (a snake of smoke; Elves drawn into the jar), The Fantasticar (it splits into four), Vivien's Arkbow (an arrow of green light), Conundrum Sphinx (white wings; a card rises before each player), Promise of Tomorrow (the dead walk into a white sun and come back out of it), Sister Repentia (a chainsword stroke; golden light when she dies), Yidris, Maelstrom Wielder (a maelstrom of four colours; small ones on your spells), Hyperion, Supreme Hero (a golden sonic boom; damage shatters on light), Inquisitor Eisenhorn (Cherubael breaks his burning chains; Clues are sealed), Death Is Irrelevant (cables and plates close over the dead), Kayla's Command (a stained window, one pane for each mode), Hit It! (warp streaks; the land drops out of warp), Jadzia Dax, Living Legacy (a glowing pod more every turn), Demon of Wailing Agonies (furnace, ragged wings, a wail of smoke), Quicksilver, Speedster (afterimages and a sudden stop), Shuttlecraft Galileo (flies in, beams Officers down, lifts off), Geometric Nexus (every spell lights the spire; it folds into a fractal), Minion Reflector (the copy steps out of the glass), Dr. Beverly Crusher (a scanner beam; healing pulses), Keeper of Progenitus (a second drop of mana from each doubled land), Phyrexian Plaguelord (plague bursts out of the sacrifice), Bloodhall Priest (the burning cross; madness sets her veils on fire), Firebird, Blazing Ranger (wings of flame ribbons that feed every attacker), Belisarius Cawl (mechanical arms at work), Rinoa, Angel Wing (wings of light lift the dead back), Shizuko, Caller of Autumn (three green lights in a gust of leaves), The Ur-Sphinx (a gale tears cards out of every library), Avacyn, Guardian Angel (a pearly dome of protection), Into the Wilds (ferns part; leaves carry the land onto the table), Uldaros Theorix (wings of folded blades, rings of thought the copies fly out of), Avenge (lightning, fire and energy, then a hammer blow of light), Sokka, Swordmaster (his black sword; Equipment flies to him), Triumph of Saint Katherine (her shield between candles; seven cards shuffled away), Methods of the Mighty (one strike for each mode), Denzilore Fatehold (paper strips carry the counters), Hercules, Olympian Hero (the golden mace), Vision, Synthezoid Avenger (cape, beam, glass), Scythe of the Wretched (the blade hooks the dead back), Rhovanion Rampager (a wolf bursts through planks; goblin shadows run from its death), Queen's Diamond (glows brighter with every charge, then lifts off), Proctor of Potential (spirit cloth over your library), Kimoyo Beads (one bead lights for each choice), Talus Paladin (light along your Allies), Savanti Romero, Time's Exile (ribbons of time bring the cards), Basandra, Battle Seraph (a golden seal at combat, her lash), Ian Chesterton (a flask, chalk circles; Sagas unroll out of a drop), Karn's Sylex (its signs burn one by one, then the nova), West Coast Expansion (an arrow for every card), Avengers Quinjet (lands over sea spray; its Hero comes down in a beam), Gelatinous Cube (a clear cube slides over the creature and carries it off), Sister of Silence (all colour goes out, one stroke cuts the spell in two), Damocles Base, Sword of Kang (a violet beam that splits in two), Eloise, Nephalia Sleuth (rain and fog; a Clue rises out of a drop of blood), Elvish Dreadlord (antlers and violet fire), Vraska's Final Mercy (it turns to stone and crumbles), Lyra, Tolarian Archangel (a floating rune the Angels rise from), The Wasp, Winsome Avenger (a tiny light that grows to her size), Federation Resupply (the transporter brings the card), Dr. Joseph M'Benga (his tube turns green, gold and red; doubled counters land twice), Daredevil, Man Without Fear (his club on its cable, radar that finds the Hero), Sanguine Sacrament (blood rises and comes down golden), Crisis of Conscience (two bare wires touch), Blech, Loafing Pest (spines all round the card), Photon, Mighty Marvel (energy that comes home in the chosen colour), Genku, Future Shaper (tokens formed out of lightning), Blinding Angel (whites out the player it hits), Fight to the Death (the fighters break apart together), Verrak, Warped Sengir (torn wings under a pale moon, blood in two streams), Kelsien, the Plague (his crossbow out of dark leaves), Echo Storm (a maze sphere of light, a smaller one for each copy), Lotus Ring (closes round its creature; mana blows away as petals), Jocasta, Automaton Avenger (a pink outline that fills in), Captain Marvel, Apex Avenger (strikes in as a golden comet), Zephyrim (jump-pack wings with jets), Borg Scout Sphere (glides in; its beam lifts the artifact creatures), Jurati, Cordial Queen (black cables, copies built of light), Primary Unimatrix Adjunct (green cables plug in), Shuri's Fabricator (prints from the bottom to the top), Valiant Endeavor (a golden shockwave, Knights riding in), Venser, Fervent Forger (what he copies is mirrored in red glass), Tamiyo, Upriser Crowned (bands of white-gold fire, her crown), Scourge of the Skyclaves (ragged wings; kicked, a crack through every life total), Thor, Asgard's Avenger (his hammer flies round the card, bolts follow his friends' hits), Jarvis (tea on the silver tray, cards served on it), Applied Geometry (a fractal wing of crystal), Starship Enterprise (out of warp, brighter engines with every charge, lifting off at sixteen), Heroic Sacrifice (a shield of light that passes on), Doctor Strange, Surgeon (operating lamps, a heartbeat for life gained), Obeka, Brute Chronologist (time shards whirl and stand still; the turn ended, the colours fade), Electrostatic Pummeler (its fist strikes the ground, bigger with every pump), Olivia, Mobilized for War (her cape and bats; her blood turns creatures), Patient Rebuilding (stone fragments out of a library, lands become light), Power Surge (sparks from untapped lands strike their player), Spellweaver Helix (cards sink into its boiling vessel), Anje Falkenrath (blood smoke and her blurred double), Ant-Man, Elusive Avenger (shrinks to a dot and springs back), Defenders of Humanity (every Astartes lands hard), Inquisitor Greyfax (her tall hat, a searchlight and a burned-in seal), Azor, the Lawbringer (blue-violet wings, a golden circle of law on each opponent), Hylda of the Icy Crown (her crown of ice grows over the card), Exterminatus (a burning beam from orbit, everything burns away), Tariel, Reckoner of Souls (black wings, red ribbons, a skull chain that drags creatures out of the graveyard), Royal Talon Fighter Jet (sweeps in and drops its Soldiers), Ulvenwald Observer (violet fog and red eyes), Fated Clash (a lightning bolt for each creature), Lokhust Heavy Destroyer (its green cannon strips creatures apart), Judgment of Alexander (a white wing over you; light shoots back), Bonfire of the Damned (a pillar of fire, bigger with X), Angelic Sleuth (a crackling halo; her light finds the Clue), Scarlet Witch, Chaotic Avenger (red hex rings catch the cards, a burst for the free spell), Kotis, the Fangkeeper (his jade blade cuts cards off the library), Winter Soldier, Reborn Avenger (his metal fist strikes out of the card, his hand pulls creatures out of the graveyard), Director Nick Fury (green screens; the Hero is picked out), Avacyn's Judgment (a stained-glass window bursts in fire), Pentavus (its huge shell settles in the dust, Pentavites launch and dock), Ground Seal (green runes), Lightmine Field (star lights that go off under attackers), Gideon's Memorial (braziers under a violet sky, a golden strike), Umori, the Collector (green ooze and growing crystals), Smaug the Impenetrable (huge wings, fire breath; fire bounces off him and leaves gold), Betor, Ancestor's Voice (a golden sandstorm, pale wings), Ghost-Spider, Gwen Stacy (swings in on a web line, a web shot per attacker), Foggy Swamp Visions (pale visions step out of teal mist), Discontinuity (a clock of light races and stops, an hourglass tips over), Saheeli's Directive (gold filigree puts the artifacts together), Healing Technique (spirit grass over the graveyard), Typhoid Mary, Fractured (mirror shards; one lights up for what she does), Alpharael, Stonechosen (a violet void ring that swallows half a life), Deathbloom Ritualist (violet ribbons and pale petals; petals rise from the graveyard as mana), Thraximundar (a black storm, his jagged giant blade crashes down and sweeps at whom he attacks), Mole Module (a steel drill bursts out of the ground, and into the library), Type-03 Borg Vessel (flies in like the other Star Trek ships, Borg beam in on green light), Avengers Assemble! (shield, lightning, repulsor beam and a green shock), Apocalypse Hydra (worm-like necks, more with X; a head spits at the target), Depopulate (a pillar of white light, every creature lifts off as pale dust), Captain America, Wings of Freedom (red metal wings, a slipstream to each other Hero), Zagras, Thief of Heartbeats (out of black smoke, red claws; a planeswalker's heartbeat stops), Eliminate the Competition (a red sigil, dagger cuts), Rowan's Talent (a sword's edge of light, sparks round the planeswalker), Spell Queller (a violet lantern the spell is drawn into, and out of again when it leaves), Marneus Calgar (his great blue gauntlet; the Marines drop from the sky), Argentum Masticore (its plated head in olive fog, burning tails that lash the target), Treacherous Blessing (a golden god's hand out of a starry night), Dimension X Pizzasaur (melted cheese everywhere, and over what it eats), Captain's Claws (claws scrape over the card, the Ally vaults in), Jhoira, Weatherlight Corsair (storm and ship's wheel, cards whirl off the library), Xathrid Necromancer (grave light, a Zombie claws up), Strefan, Maurer Progenitor (red curtains before moonlit cathedral windows, his black cape), Belbe, Corrupted Observer (creeping black oil), Frost Titan (a blizzard, ice over the table and his great axe; what he counters freezes and shatters), Ravenous Slime (it drags what would die into itself and swells), Devil Dinosaur (his red head roars out of the jungle mist), Increasing Confusion (a whirl of torn pages), She-Hulk, Wallbreaker (her fist through a wall), Witherbloom, the Balancer (huge feathered wings, a moving neck, green breath), Devil's Play (fire poured from above, wider with X), Identity Thief (a cracked mirror in a gilded frame that creatures vanish into), For the Emperor! (a red war sky, a chainsword for each of your creatures), Gruesome Slaughter (bony limbs in the smoke that strike for your creatures), Resolute Archangel (great dark wings, her sword, golden light for your life), The Dominion Bracelet (crystal shards, a cage round the opponent it rules), Aluren (a jungle pool), From Under the Floorboards (Zombies through splintering boards), Vito, Fanatic of Aclazotz (his sweeping cape), Assimilation Aegis (a badge that swallows creatures and gives their shape away), Overabundance (chalk runes round whirling mana), Mythos of Nethroi (a cave painting with a very long tongue), Rimefire Torque (cold blue fire), N'Yami-Class Mother Ship (a ring ship out of the clouds, its beam), Atla Palani, Nest Tender (a collar of macaw feathers, hatching Eggs), Madame Null, Power Broker (a city at night, a signed contract), Comforting Counsel (a steaming cauldron that boils over), Convert to Slime (cards melt, the puddles become the Ooze), Warmaker Gunship (thrusters and a shot for each artifact), Captain America, Super-Soldier (his spinning shield), Vanguard Suppressor (jump jets and tracers), Assault Intercessor (a running chainsword), Fblthp, the Lost (lost in a hurrying crowd), Choreographed Sparks (two dancers of fire, a burning twin), Azog, Moria's Ruin (his cleaver, a goblin horde), Serra Redeemer (cream-gold wings and her shield), Starnheim Unleashed (a prism sky, Angels on rainbow streaks), Curie, Emergent Intelligence (three lamps that scan), Unesh, Criosphinx Sovereign (wings at dusk, ram horns, two piles), Prognostic Sphinx (a night of coloured stars), Agent Phil Coulson (daylight through the tower's window), Serra's Guardian (slate-tipped wings and her spear), Cryptek (green lightning that pulls the dead together), Professor Hulk (a green shock in the cracked ground), Griselbrand (pale wings, curled horns, an ember on his brow), Spectacular Pileup (a car crash in five colours), Prototype Portal (a liquid lens), Omnath, Locus of All (a red storm, four hands of light), Rhys the Exiled (bow and forest light), Lyra, Archangel of Dawn (white wings at dawn), Chevill, Bane of Monsters (his jawbone blade and tooth marks), The Destined White Mage (ribbons of blue-white magic), Geometer's Arthropod (a leaf of light that draws itself), Shroofus Sproutsire (red mushrooms and spores), Shadow of the Grave (a long shadow over the desert), Etherium-Horn Sorcerer (silver horns and an orb), Coercive Portal (a brass arch with a white swirl), Kamber, the Plunderer (cobwebs, red threads), Fraying Omnipotence (two dark spheres, pink lightning), Argent Dais (porcelain blades and black oil), Falcon and Redwing (red wings, birds), Withering Curse (a web of violet energy), Sun Quan, Lord of Wu (a yellow cape, thundering hooves), Desolation of Smaug (his shadow passes over in fire), Revivify (light from above), Sigarda's Vanguard (white wings, spears of light), Amy Rose (her hammer), Oath of Jace (cards out of blue mist), Desecration Demon (amber wings and candles), Grismold, the Dreadsower (vines and a poisonous flower), Kalemne, Disciple of Iroas (red cape, two cuts), Averna, the Chaos Bloom (three streams of energy), Their Number Is Legion (black monoliths under a green star), Astelli Reclaimer (wings of starlight), Game Over (a cage of red lasers and the words themselves), Kabira Evangel (a campfire under the stars), Space Marine Devastator (the grav-cannon fires), Barbflare Gremlin (a burning tail), Zhur-Taa Ancient (steps that shake the table), Helga, Skittish Seer (water and bubbles), Commence the Endgame (Bolas's wings unfold), Panther Robot (its laser), Commander's Insignia (a golden sun that flares with your commander), The Mycotyrant (glowing gills, mushrooms coming up), Ori, Plate Stacker (flying plates), Mass Polymorph (everything turns to silk and back), Gardenize (three lamps in a ring of vines), Kethis, the Hidden Hand (a quill writing runes), Skemfar Avenger (the axe and violet wisps), Appa, the Vigilant (horns, sky wind and a bellow), Worldfire (the whole screen burns), Super Combo (a red blur, hit after hit), Wasteland Raider (gas mask and green plasma), Ferrafor, Young Yew (the yew crown, counters parting in two), Rolling Earthquake (a wave across the whole table), Synthetic Destiny (claws drag your creatures down, seams give the new ones), Weather Maker (the storm ball charges and strikes), Officious Interrogation (runes round the asked players), Omo, Queen of Vesuva (silver doubles, liquid silver), Anje, Maid of Dishonor (petals and a spilled goblet), Heroes' Bane (a head for every counter), Flamekin Herald (an arc of golden fire), Rapid Augmenter (two gauntlets clank together), Quandrix, the Proof (fan wings and the blue ribbon), Dalek Drone (exterminate: an X-ray beam), Eladamri's Vineyard (flowers and green lights), Sanctuary Warden (stone wings, the glass halo), Verdeloth the Ancient (the great crown, sprouting Saprolings), Admonition Angel (folded away in dark cloth), Captain N'ghathrod (tentacles that mill and steal), Mitotic Slime (it splits and splits again), Assault on Osgiliath (spears across the table), Titan Forge (the seal fills, the Golem rises), Dalakos, Crafter of Wonders (fin sails and sparks), Sphinx of Forgotten Lore (dark wings, blue flames, runes), Magus of the Moat (the molten moat), Anje's Ravager (snapping fangs), Narset, Enlightened Exile (ribbons of light), Chronomancer (glowing cubes), Lumen-Class Frigate (the ship glides in), Kellan Joins Up (the hat), Oran-Rief Ooze (the arm of slime), Avacyn's Memorial (the marble angel in moonlight), Hulkbuster Armor (its plates lock together), Accomplished Alchemist (ribbons and vials), Mandate of Peace (burning fists put out), Dina, Essence Brewer (brew and fungus), The Fire Nation Drill (the turning drill head), Sin Prodder (flames and a trident), Cloud, Planet's Champion (the Buster Sword), Polymorph (teal fog and twisted hands), Widespread Brutality (the Army's wave of fire), Gerrard's Hourglass Pendant (the hourglass and its sand), Red Sun's Twilight (a red sun and the dragon engine), Bounty Agent (its chains), Magus of the Vineyard (the mossy staff), Teysa, Opulent Oligarch (a moonbeam and her ghosts), Ultimate Magic: Meteor (the burning rock comes down), Ruthless Winnower (the hanging dagger), Gorma, the Gullet (its maw and tongue), Shardless Agent (crossed blades), Repay in Kind (everyone's life runs out red), Anzrag's Rampage (the mole god's claws), Disruptor Flute (its lime green sound), Paradoxical Outcome (the golden hoop), Aegis Angel (wings before a low sun, a shield of light), Cavalier of Gales (the gale and its fin wings), Olivia Voldaren (a glass of blood, black feathers), Omnath, Locus of Creation (four burning hands), Immersturm Predator (burning clouds, a molten rim), Search the Premises (search lights), Legion's Initiative (a row of spears), Warrior's Oath (clasped hands, a red sun), The Peregrine Dynamo (blue-white fire), Kimahri, Valiant Guardian (his spear), Fall of Cair Andros (winged pillars in the fire), Mythos of Snapdax (the painted beast's claws), Leonin Shikari (a silver slash), Biogenic Ooze (slime welling up), Kenrith, the Returned King (his throne ring and crown of light), Plasm Capture (glowing plasm), Canoptek Wraith (blade limbs), Aggressive Biomancy (a green tunnel and its wave), The Ring Goes South (a misty waterfall), Loyal Tutor (a doorway of fire), Black Widow, Agile Avenger (electric batons), Yuna's Decision (drifting orbs of light), Company Commander (his sabre and tracer fire), Phenax, God of Deception (his starry cloak and golden mask), Belonging (the horned head in turquoise clouds), Ultramarines Honour Guard (the great axe), Will, Scion of Peace (a crown of ice-blue flame), Bloodbraid Challenger (claw slashes and arrows), Knowledge Pool (a basin of white light), Bulwark Ox (its armoured head and white shields), Lavaleaper (burning antlers), Shabraz, the Skyshark (brown wings and a bite), Akroma, Angel of Fury (burning wings and a shockwave), Tranquil Frillback (its glowing sail), Curse of Fool's Wisdom (black hair out of a book), Ochre Jelly (slime arms, more with X), Thorn of Amethyst (the crystal grows out of its shell), Five Hundred Year Diary (blue ink off turning pages), Kinetic Ooze (glassy spikes), Blitzball Stadium (the sphere of water, balloons), Oath of Gideon (the raised hand in golden fire), Dictate of Karametra (the goddess' face in the clouds), Rodolf Duskbringer (white wings in the dusk), Olivia, Opulent Outlaw (her scarf and flying coins), Abuelo, Ancestral Echo (what he takes comes back as an echo), Regal Imperiosaur (its head comes round the card and roars), Windreader Sphinx (it reads the wind), Copy Land (an island and its mirror image), Sakashima's Protege (the mask goes up in smoke), Predator Ooze (a limb of slime), Sister Hospitaller (up under the surgeon's lamp), Biowaste Blob (its copy is pulled out of it), Kamahl's Druidic Vow (the sword goes into the ground), Bard, King of Dale (the great bow drawn), Medomai the Ageless (night wings close over the player hit), Ravenous Robots (they come running), Dosan the Falling Leaf (leaves fall at each new turn), Jodah, the Unifier (five colours come together), Dark Tutelage (the lesson and its price in blood), Sauron, the Necromancer (a Wraith out of the grave), Sarkhan's Unsealing (fire breaks out of a seam in the stone), Hourglass of the Lost (petals and golden sand), Neverwinter Hydra (pale necks, more with more counters), Aragorn, the Uniter (each colour its answer), Vona, Butcher of Magan (the golden rapier), Green Sun's Twilight (a ruined beast in the mist), Sarevok's Tome (signs of light), Always Watching (eyes over every creature), Pernicious Deed (pale fire out of the relic), Archive Trap (the archive comes down), Tannuk, Steadfast Second (his creatures come down in a rush of light), Nylea's Intervention (arrows of starlight for what flies), Wand of the Worldsoul (a blossoming branch), Spirit of the Labyrinth (a maze locks round the card), Abhorrent Overlord (Harpies swoop in), Defiling Daemogoth (four arms weave green rings), Zurzoth, Chaos Rider (Devils jump out of flames), Cultist of the Absolute (tentacles take the upkeep's price), Elena, Turk Recruit (two quick punches in the snow), Raffine, Scheming Seer (golden wings, blue crystal), Higure, the Still Wind (a short sword under a violet moon), Steel Seraph (a copper halo for the chosen creature), Phylath, World Sculptor (feet of rock and root), The Rollercrusher Ride (a burning car loops round the card and crashes into its targets), Mind Grind (a head comes apart in fire), Jarad's Orders (one to the hand, one under the ground), Doran, the Siege Tower (arms of bark), Immoral Bargain (a ghost skull snaps shut), Glimmer Lens (a pane of light), Phyrexian Revoker (insect legs over the card's edges), Thopter Assembly (flies apart into Thopters), Gargos, Vicious Watcher (two heads snap when it fights), Olivia, Crimson Bride (the dead rise behind her gown), Vastwood Hydra (heads of bark, roots to the creatures it feeds), Verdant Force (two arms come down into the swamp), Iymrith, Desert Doom (sand and violet lightning), Sphinx of the Revelation (steel wings, two mirror balls), Elderfang Venom (poison on every attacking Elf), Saproling Symbiosis (fungus worms arch over the field), Dream Harvest (a blue dream, small dark hands), Delete (red rays, everything breaks up into squares), Rith, Liberated Primeval (lilac wings over the clouds), Angelic Chorus (every creature that comes has wings for a breath), Spear of Heliod (comes down out of the gold, is thrown), Oblation (gold dust into the bowl), Green Slime (closes over what it catches), Progenitor Mimic (its copies step out of the original), Prosperous Bandit (a ringed tail, stolen coins), Craterclaw Colossus (a wooden giant moved by red strands), Trinisphere (the orb burns up), Ob Nixilis, the Ascended (green wings, a halo; the tapped fall in its light), Proteus Staff (one creature in, another out), Pantlaza, Sun-Favored (roars before a red sunrise), Izoni, Thousand-Eyed (the swarm), Xu-Ifit, Osteoharmonist (bones like notes), Vashta Nerada (the shadows that creep), Dazzling Sphinx (blue wings, a mane of water), Illuminor Szeras (souls on the green blade), Nemata, Primeval Warden (arms of root and moss, Saprolings sprout), Arcane Heist (scrolls swing through on a violet wind), Stitch in Time (a rent of light sewn shut), Splinter Twin (the creature's own image steps out), Sweet-Gum Recluse (a spider on its thread, amber gum), Shelinda, Yevon Acolyte (her song in window light), Gatta and Luzzu (brown ribbons whirl), Araña, Heart of the Spider (four armoured legs), Into the Time Vortex (the blue box in the whirl, back on the rebound), Ugin's Binding (a column of light and hedrons, what returns is drawn up), Aurora Phoenix (wings of fire under an aurora), Wulfgar of Icewind Dale (the hammer comes down, twice when he attacks), Cayth, Famed Mechanist (a little machine hovers, Servos are welded), Shanid, Sleepers' Scourge (the gear mace in a violet morning), Sami, Wildcat Captain (balls with blades of light), Shredder, Shadow Master (his shadows step out of him), Savage Order (two jaws in the mist, the Dinosaur walks out), Mistcutter Hydra (rose heads, more with more counters), Zara, Renegade Recruiter (red wing sails), High Perfect Morcant (a crown of leaves, thorns for the blight), Stolen Identity (a ghost fire round an empty shape, the copy stands up in it), Reluctant Role Model (a glaive with green scratches), Grave Betrayal (hands of bone pull the dead out of the ground), Smaug, Wicked Worm (crimson wings over gold), Yorion, Sky Nomad (pale fins over a sea of clouds), Teysa, Orzhov Scion (a silver sun), Treasure Chest (opens in light and coins; pays, teaches or snaps shut), Brought Back (time runs back), Ravenous Tyrannosaurus (roars, bites), Two-Headed Hellkite (two necks that roar in turn), Gilgamesh, Master-at-Arms (his naginata before a great sun; Equipment falls out of the sky), Verdant Kraken (tentacles of bark break out of the ground), Preacher of the Schism (signs light up on the cave wall), Satsuki, the Living Lore (fans, bands of golden signs), Wakka, Devoted Guardian (the blitzball), Haunted One (a shadow closes its arms), Sin, Unending Cataclysm (its head comes up out of the sea and drinks the counters), Urza, Prince of Kroog (staff and sparks), Memory Plunder (a claw of fire tears the spell out of the graveyard), Assemble the Players (a bright gate in the woods), Sinister Gnarlbark (thorn arms under a green eclipse), Aang, Airbending Master (rings of wind; his gust; his Allies set down by the wind), Summon: Good King Mog XII (the crowned sceptre dances, his Moogles drop in), Naga Fleshcrafter (a feathered tail round the card; copies shed their scales), Gimli's Reckless Might (the axe splits the ground), Long-Range Sensor (its eye sweeps the table), Purphoros, Bronze-Blooded (blows of a golden hammer, lava), Captain Sisay (her sabre before the clouds), Everything Comes to Dust (everything burns to golden dust), Wyll, Blade of Frontiers (a thrust through fire), Horn of the Mark (the silver horn, blown over the charge), Ultima Weapon (the crystal sword falls through the creature it destroys), Spit Flame (out of a dragon's mouth), Shadowgrange Archfiend (black arms seize what is sacrificed), Mendicant Core, Guidelight (lightning to every artifact), Yuna, Hope of Spira (an aeon's horns, pyreflies), Nightmare Shepherd (wings of night sky, the crook), Summon: Magus Sisters (three lights, their three chapters), Arc Reactor (its ring wakes), Strixhaven Stadium (rockets for every point), Astarion, the Decadent (a camp fire in a cold night, his dagger; Feed and Friends each their own look), Consuming Tide (a wave over the whole table), Vexilus Praetor (a tower shield before every commander), Ancient Adamantoise (the horned head; blows break on its shell; its Treasures roll out), Flickering Hound (cards jump apart in slices), Reki, the History of Kamigawa (golden signs from his biwa), Blue Sun's Twilight (claws round a white blue sun), Hydra Broodmaster (rose heads, golden eggs that hatch), Seer's Sundial (its shadow runs round), Vraan, Executioner Thane (black hooks), Canoptek Scarab Swarm (the swarm dives on the graveyard), Mirror March (endless red reflections; the copies step out of the original), Cosmic Intervention (a longship of green light; what it saves comes ashore), Ramos, Dragon Engine (five lights of mana), Endless Foot Assault (Ninjas drop out of the smoke), Ovika, Enigma Goliath (porcelain wings over burning ground, its Goblins out of the cracks), Heartbeat of Spring (two heartbeats of green light; every land's mana comes twice), Yoshimaru, Ever Faithful (a throne of his own), Metropolis Reformer (a star of crystal behind her), Nogi, Draco-Zealot (three beats of the drum; a dragon's shadow), Wild Ricochet (a stream of light breaks in two), Chaos Dragon (torn red wings; fire rushes ahead of its attack), Absolute Virtue (petal wings; petals of light close round its player), Sludge Monster (slime runs down over its victim), Metallurgic Summonings (chrome blades put each Construct together), Darksteel Angel (steel wings; a gleam of steel round its player), Horizon Stone (an endless loop with sparks running round it), Angelic Field Marshal (ember wings; with your commander there its order runs to every creature), Tiamat (five heads rise and breathe; each brings its Dragon to the hand), Drogskol Reaver (ghost hands; one draws the card), Shadowheart, Dark Justiciar (an arc of violet moonlight; the sacrificed creature's strength comes back as cards), Unfinished Business (the creature is drawn back in lines of gold, its Equipment after it), Bronzebeak Foragers (what they exile is tossed off the table), Demonic Junker (the horned prow runs its victims over), Llanowar Loamspeaker (roots lift the land out of the ground), Preston, the Vanisher (a red curtain and a conjurer's hat; the copies jump out of it), Hushbringer (clear faerie wings), Dismantling Wave (crystal pillars come down and break), Scion of Draco (molten machine wings, its gifts light up by colour), Orochi Soul-Reaver (four arms with blades out of red smoke; one snatches the card), Wheel of Fate (every hand is drawn into the door in the dead tree, seven cards come out), Roil Elemental (broken rock closes round what it takes), Protection Magic (a dome of six-sided cells over each creature), Gadrak, the Crown-Scourge (its claw sets down each Treasure), Hunting Velociraptor (eyes in the jungle, claw cuts), MacCready, Lamplight Mayor (a string of lamps; they go out over your small attackers), Altered Ego (a mirror breaks and comes together as the copy), Elementalist's Palette (gems on strands of magic), Chocobo Knights (golden plumes), Sephiroth, Fallen Hero (the long sword through a wall of fire, back from the grave in black feathers), Determined Iteration (each copy is carved out of green clay), Oltec Matterweaver (strands of rose light close and leave the token), Herald of Eternal Dawn (golden wings in the sunrise), Dina's Guidance (the creature card rises out of a cauldron of twigs), Aboleth Spawn (a round maw out of the deep), Marketback Walker (it steps out on copper legs with lanterns), Chainsaw (it cuts through its target and revs with every death), Goblin Sharpshooter (bursts of slugs, reloaded when something dies), Sunfrill Imitator (its fan of feathers snaps open), Fight Rigging (a punch each combat), Conformer Shuriken (it flies to the creature it taps and brings back its strength), Gonti's Aether Heart (it beats with every artifact, races and bursts for the extra turn), Orb of Dragonkind (a dragon of fire rises out of the broken orb), Champions of the Perfect (an arrow brings each card), Reya Dawnbringer (the dawn breaks over the creature she brings back), Sakashima's Student (its porcelain mask flies over from the creature it copies), Storm of Saruman (a falling star breaks in two for the copied spell), Depthshaker Titan (its saw drives up through the ground, molten seams wake your artifacts), Betor, Kin to All (its light goes through your creatures, then half of each opponent's life), Omnath, Locus of the Roil (four claws of fire and green water, one thrown for its damage), Lathiel, the Bounteous Dawn (the unicorn's horn shines and hands out its counters), Gluntch, the Bestower (a long tendril reaches over with each gift), Hide on the Ceiling (hands of light lift the creatures out of sight and set them down again), Selfless Safewright (a petal shield over each creature it keeps safe), Aetherworks Marvel (sparks of energy, filigree arms draw six cards up in light), Haunting Voyage (a black longship brings the dead ashore), Dragonborn Champion (a red sword cut, the card flies out of it), Thopter Fabricator (golden moth wings, the Thopter flits out), Come Back Wrong (dragged into the dark, back in jerks under two red eyes), Victory Chimes (the bronze bell swings and rings), Winter Orb (a globe of old blue ice, and the lands that stay tapped freeze over), Rikku, Resourceful Guardian (blue crystals carry the stolen counter over), Ureni of the Unwritten (opal wings in curtains of pastel light, the Dragon steps out of them), Repurposing Bay (jointed arms weld the new artifact together), Ignite the Future (ribbons of fire light the three cards), Fiendish Duo (two red-hot forks stab, one for each half of the doubled damage), Master of Cruelties (the life is pulled out in one stream, one small flame stays), Species Specialist (a cut where the creature fell, its blood runs to your hand), Nesting Dragon (an egg settles into the embers, cracks, and the young Dragon rises), Gishath, Sun's Avatar (the sun behind its roaring head, the jaws shut on the player it hits), Hour of Promise (a cloud of locusts sweeps through a dusty sunset, the Zombies claw up out of the sand), Bishop of Wings (an Angel's feathers drift to your life, a dying Angel's light becomes the Spirit), Summon: Ixion (a spiral horn over the card, lightning runs down it), Kinjalli's Sunwing (feathered wings, and their shadow passes over each creature your opponents play), Maester Seymour (blue spirit wisps carry the counters and burst round him), Cut Your Losses (the library is cut in two and its lower half crumbles), Riptide Gearhulk (brass gears, pouring water, a wave that washes permanents into the library), Doubling Cube (the carved cube turns in yellow fire and every mana light splits in two), Reckless Endeavor (two dice roll across the table: one becomes a dragon's breath, the other Treasures), Level Up (a neon arrow lights up behind the creature), Phyrexian Triniform (silver claws rake up out of torn ground), Zellix, Sanity Flayer (pale hands reach out of violet mist), Wakening Sun's Avatar (the sun rises over the table and only Dinosaurs stay standing in its light), Endrek Sahr, Master Breeder (a Thrull drops out of a flesh pipe for each mana), Tempered Steel (a steel fist through dark stone), Scion of Calamity (a burst of red and teal feathers), Gogo, Master of Mimicry (rings of turquoise mist close round what it copies), All-Out Assault (violet lightning jumps from creature to creature), Basim Ibn Ishaq (white and blue cloth, a hidden blade), Canopy Tactician (mossy boughs and a spear with pink blossom), World at War (dust rolls in from both sides, weapons rise in the haze), Pick Your Poison (a bronze flask tips over, green vapour curls out), Ultima, Origin of Oblivion (deep blue shafts of light and dark tendrils), Tyvar, the Pummeler (a thorny club swung in green light), Flameshadow Conjuring (a dragon's head of fire rears up out of embers), Norn's Choirmaster (porcelain wings and Phyrexian script), Test of Endurance (two maces clash; three times when you win with it), Darkstar Augur (bat wings and a small galaxy whose star falls on your library), Thundermane Dragon (a mane of lightning), Temple Altisaur (warm sun through leaves), Mirrorworks (three cracked mirrors; the reflection steps out as the copy), Parapet Thrasher (broken masonry, and a look for each of its choices), Mutable Explorer (a lantern staff and glowing mushrooms), Tectonic Giant (glowing rock pushes up, the ground splits), Heartless Hidetsugu (a spiked club slams down, a red crack runs to every player), Necrogoyf (long grey jaws that snap at your hand), Conspicuous Snoop (a goblin's hand wipes a fogged window), Otharri, Suns' Glory (wings of light), Serra Paragon (a pale sun and white silk), Lulu, Stern Guardian (a spinning blue orb), Greensleeves, Maro-Sorcerer (a crown of mossy branches with red buds), The Endstone (the table sinks under still blue water and a stone egg rises), Lae'zel's Acrobatics (a silver and a red-hot blade cross), Lifeblood Hydra (red heads by its X; dying, its life streams to you), Doppelgang (copies step out of the original as blue outlines), Leyline of Abundance (light bursts up between standing stones), Redoubled Stormsinger (lightning and red echoes), Marauding Raptor (it really bites), Elvish Piper (butterflies dance to a double flute), Chivalric Alliance (a shining blade and a pale cape), Rionya, Fire Dancer (ribbons of fire dance round her, her copies step out of flames), Vorpal Sword (the red-hot blade in green mist, and one clean cut for the player it kills), Vedalken Archmage (a honeycomb of blue light), Yarok, the Desecrated (a pale thorny web with a beating green heart), Avacyn, Angel of Horror (a night storm with crows over the whole table), Library of Leng (an old book in candlelight), Ancestral Vision (blue water climbs a ruined temple until it stands whole), Canopy Gargantuan (green breath and leaves over the table), Angel of Destiny (four brown wings, a band of light over her eyes), Ulvenwald Hydra (mossy worm heads, one for every two lands), Krang, Utrom Warlord (lightning over the whole table, a spiked mace smashes down), Vraska Joins Up (snakes coil out from behind the card, venom drops on your creatures), Traumatize (a mind storm whirls half the library into the graveyard), Sundial of the Infinite (its shadow races round and the turn ends in golden dusk), Thousand-Faced Shadow (masks of light in violet smoke), Ripjaw Raptor (claws and feathers, snapping jaws when hurt), Weathered Sentinels (three bronze statues rise), Storm Herd (a herd of pegasi gallops over the table), Karn, Legacy Reforged (bronze bands curl round the card), Mana Sculpt (the burst frozen under blue glass, its mana rains back), Nykthos Paragon (a wheat field under stars), Iron Spider, Stark Upgrade (brass scrollwork and welding sparks), Time Sieve (five artifacts run through an hourglass as star dust), Gandalf the White (the White Tree in light), Voice of the Blessed (its ghostly mantle blows open behind it, wider as it grows), One with the Machine (lightning from your artifacts), Curious Altisaur (its long neck looks about), Archenemy's Charm (a violet sigil), Vein Ripper (red mist and daggers), Benevolent Hydra (more heads with more counters), Jeskai Ascendancy (blue, red and white wind closing round it, a gust along your creatures for each noncreature spell), Settle the Wreckage (a sandy wind, the attackers break into planks and blow away), Scholar of New Horizons (a map unfolds and draws its route), Nature's Will (black roots with green light wrap the opponent's lands), Angrath's Marauders (the table's edge burns, two cutlasses clash, a second blow of fire on every hit), Wrathful Raptors (raptors dash across the table and bite back), Linvala, Keeper of Silence (four wings, then everything holds still, a veil over the opposing creatures), Torrential Gearhulk (the bronze giant and its torrent), Fated Firepower (a pink star, fire out of the ground, bigger with X), Zenith Chronicler (a red sun and five gems that light up in a spell's colours), Molten Echoes (a figure of fire tears out of the creature and cools into the token), Icon of Ancestry (a stained-glass window lights up pane by pane), Ancient Stone Idol (the horned idol rises through a waterfall and breaks into its Construct), The Mind Stone (a sign of golden light once it is harnessed), Wand of Wonder (coloured bursts by the d20, and butterflies), Regisaur Alpha (its feathered head roars, the Dinosaurs get a streak of haste), Toxrill (slime floods the table, drips over every creature, and a slug crawls out of the dead), Harvest Season (light from the tapped creatures, the lands sprout and blossom), Unbound Flourishing (vines that split in two), Giada (wings of glass, a shard for each counter), Mutilate (the table sinks into violet dark under a silent scream; every creature withers, more with more Swamps), Surge Conductor (a charged steel ball circles it; when it proliferates, lightning jumps to everything that gets a counter), Primordial Hydra (yellow-green heads by its counters, twice as many at your upkeep), Court of Garenbrig (two woven trees grow into a gate; your upkeep sends green light through it to your creatures), Dictate of the Twin Gods (two giants clash in golden dust; doubled damage lands as a second golden hit), Oath of Teferi (the exiled permanent breaks into grains of time that run back together; a planeswalker's second activation shows its echo), Ezuri, Renegade Leader (green light closes round the Elf he saves; his great ability charges through every Elf), Endless Atlas (mountains rise out of an old map; a line of ink runs to your three lands), Inscription of Abundance (a dark stone turns with a sign lit for each mode, and each sign flies to what it does), Astral Dragon (the table turns to night and a dragon of stars flies across it; star lines draw a dragon round each copy), Triplicate Titan (bronze wings in a pink storm sky; when it dies, three glowing plates of it are hammered into the Golems), Verdant Sun's Avatar (sun breaking through moving leaves; light flows to you from each creature that comes in, stronger with more life), Summon: Yojimbo (purple and gold silk and his roaring guardian dog; one white cut and the target falls apart into petals; coins and silk guard your side, then tossed coins become the Treasures), Descendants' Path (an old tree under moons in their phases; roots run to your library, the moons light up when you cast the card), Darksteel Colossus (two heavy steps, black iron plates slam together round the card, steam and glowing seams; the plates sink into your library), Harmonized Crescendo (rings of turquoise water and sound crossing over the table, each creature of the type rings back), Mina and Denn, Wildborn (two shadows leap past each other through golden mist; the land goes up in leaves), Bruvac the Grandiloquent (parchments unroll all round him; a second scroll whips open when an opponent mills), Steelbane Hydra (grey turtle heads by its counters; one bites the target to pieces and crumbles), Together Forever (a gold and a blue light lock into a ring, which carries the creature back to your hand), Venser's Journal (a great book opens behind the card and turns its own pages; in your upkeep a glowing line of runes flies to you for each life), Glint-Horn Buccaneer (a spiked ball on a chain swings round the card and smashes down; discard, and it slams into each opponent), Isshin, Two Heavens as One (two glowing katanas cross behind the card; an attack trigger that happens twice gets two quick cuts), Emeria Angel (white wings and a circling flock; with each land a bird leaves her and lands as the token), Summon: Knights of Round (a huge holy sword comes down; each Knight steps out of a sword of light, and the last chapter sends blades in from every side), Fractured Sanity (the night sky over each opponent's library cracks like glass and carries the cards off), Bone Miser (bones creep to the card; a discard builds the Zombie out of bones, sends you two black lights, or a dead hand holds up a card), Tome of Legends (candlelight and loose pages; your commander's deeds fly in as a page, and a page torn out becomes your card), Nissa, Resurgent Animist (roots grow round the card and green light runs through them; the second land has roots lift a card out of your library), Currency Converter (a brass cash register rings up; it swallows discarded cards and pays out in coins, or lets a shadow with a knife slip out), Gift of Immortality (golden clouds part behind the creature; when it returns, gold flies out of the graveyard and it forms again in the clouds), Summon: Titan (rocks rise and he heaves a boulder over his head; it crashes onto your library, your lands break out of the earth, and a shockwave of stone runs into the creature he makes bigger), Resplendent Angel (pearly wings; her Angel comes down in a column of feathers, and the wings blaze when she grows), Winds of Abandon (cherry petals wrap the creature and it crumbles into them; overloaded, a petal storm crosses the table), Halo Fountain (jets of pink and violet water, one arcs over to each Citizen; win with it and the fountain fills the whole screen), Phyrexian Obliterator (barbed legs unfold in black fog; its limbs lash out and tear up what is sacrificed), Hulking Raptor (two heavy steps and a red feather crest snaps open; its mana leaps to you as green lights), Eldritch Immunity (plates of black glass close round the creature and the colours slide off), The Battle of Bywater (pitchforks, spades and hoes fly into the big creatures, then baskets of food drop in), Sunbird's Invocation (a burning bird sweeps past; it flies over your library and lights up the revealed cards), The Gaffer (the earth bursts and he pulls out a clump of potatoes; his card comes out of the ground too), Bitterbloom Bearer (a branch grows from the card and its flowers light up one by one; petals carry each Faerie in), Maddening Cacophony (lightning round the libraries, the milled cards torn off on jagged ways; kicked: a whole storm), Starfield Vocalist (his song sweeps out in blue bands with stars; a doubled trigger echoes twice), Loyal Warhound (a spiral shield slams down before the card; a golden trail bounds to the Plains), Jin-Gitaxias, Core Augur (rings of Phyrexian script, two long claws close round the card and rake your opponents' hands), Alesha, Who Laughs at Fate (red streamers in a storm; they race ahead as she attacks, and the raided creature charges out of the graveyard), Charming Prince (velvet curtains open on golden light; they close over the exiled creature and open again when it returns), Hit the Mother Lode (the rock splits along magenta veins and gold bursts out; coins land as each Treasure), Battle Angels of Tyr (white wings, and every copy steps out in light with wings of its own), Rain of Riches (gold coins rain into a heap while a dragon's shadow passes; a spell paid with a Treasure bursts into coins), Cover of Darkness (the dark closes in round a swinging lantern; the chosen creatures sink into shadow), Apex Altisaur (its long neck rises over the shaking table and roars; each fight, the head comes down on the target), Treasure Nabber (goblin hands hold up a glowing ring; a hand grabs the artifact it steals), Gratuitous Violence (two spiked gauntlets crash together in fire; your creatures' damage lands a second punch), Time Wipe (a clock of light runs backwards and the creatures crumble as its hand passes), Surrak and Goreclaw (a violet spirit bear roars in the snow; claws of light, then the creature charges), Rhox Faithmender (falling water and a staff striking a golden wave; life gained comes in a second stream), Monastery Mentor (waterfalls and red petals; each Monk leaps in as a figure of light), Aether Channeler (wind and lightning race round it; the Bird, the bounce and the card come on the wind), Duelist's Heritage (two ghostly swords cross; a creature given double strike is cut across twice), Topiary Stomper (leaves whirl into a hedge tyrannosaur), Jadar, Ghoulcaller of Nephalia (his Zombie climbs out of the earth), Tendershoot Dryad (a bud opens and drops a seed for every Saproling), Key to the City (the key turns, a door of light opens behind the creature), Bonehoard Dracosaur (leather wings and flying bones), Altar of the Brood (a snake of blue smoke strikes at the libraries), Darksteel Forge (a black tower, molten metal running over the table), Call of the Ring (teal smoke and ember light), Deadeye Navigator (the ferry on moonlit water; blinked creatures sink into it and rise again), Spellskite (thorned legs unfold before a pale moon; a spell turned on to it bends off its old target), Portal to Phyrexia (a burning tear across the table, a horned horror in it), Kodama of the East Tree, Mesmeric Orb (a mirror ball that mirrors the table), Ghalta, Stampede Tyrant (the herd runs through a wall of dust), Marvin, Murderous Mimic (a puppet on strings), Summon: Bahamut (crimson wings, falling stars, and Mega Flare), Titania, Protector of Argoth, Shark Typhoon (its Sharks leap out of a waterspout), Skyclave Apparition, Ashaya, Soul of the Wild (root arms out from under the card, a bark mask rises behind it), Burgeoning, Loot, Exuberant Explorer, Boromir, Warden of the Tower (a free spell shatters on his shield), Delney, Streetwise Lookout, Teleportation Circle (its target dissolves up out of a circle of light and comes back), Inspiring Statuary, Eerie Interlude (your creatures drift off into the fog as silhouettes), Serra Ascendant (her silk bursts open at 30 life), Herd Heirloom (a ghostly herd charges through), Trouble in Pairs, Archaeomancer's Map, Ancient Greenwarden, Narset's Reversal, Archivist of Oghma, Enduring Innocence (a lamb of light leaps across), Enduring Curiosity (a cat of light), Vanquish the Horde (a blade of light sweeps across the table), The Wind Crystal, Raise the Palisade (a wall of ice shoots up and throws the creatures back to their owners' hands), The Needs of the Many, Class-4 Tactical Cube, Alquist Proft, Master Sleuth, U.S.S. Defiant, Mirror Migrant, Be'lakor, the Dark Master, Branching Timeline (a stream of light parting across the whole table), Nog, Ambitious Cadet (a gold pip for every promotion), Fanatic of Rhonas, Cabal Ritual, Blasphemous Edict (thirteen candles go out one after another), J. Jonah Jameson, Archfiend of Spite, Venomcrawler, Synthesizer Labship, Shang-Chi and the Ten Rings (a ring more for every counter), Lavinia, Foil to Conspiracy, Willowdusk, Essence Seer, Kazuul Warlord, Stable Wormhole, Helm of Obedience, Lord of Change, Merchant of Truth, Plague Drone, Rakdos, the Showstopper (a coin spins over every creature), Return to the Light Realms, Demonlord Belzenlok, Volcanic Salvo, Hero of Goma Fada, Wartime Protestors and Curse-Marred Demon.
- **Fewer hitches:** the effect pictures of 283 more cards are loaded before the game starts, not when their effect first plays.
- **Card looks that never played:** about 25 cards with more than one ability (Tyvar, the Pummeler, Darkstar Augur, Inti, Psychic Frog, White Plume Adventurer ...) now show the effect of the ability that was really used.
- **Parapet Thrasher bites like a dragon:** a real horned dragon's head bites through the artifact, no longer a long flat snout; Necrogoyf's jaws are a quarter smaller.
- **Calmer card looks:** the newest effects are sized by mana cost now, so a cheap card no longer fills the table; the big shows are left to the expensive cards and the board wipes.
- Behind the scenes: every picture, sound and font of the game has a class now (free to share, Magic flavour, our group only, or to be repainted), with a check that none is left out. Nothing in the game changed.
- **Dragonback Assault** has new dragons: as it enters, their shadows sweep over the table with beating wings and breathe fire on each creature as they pass.
- **Settings are safer:** when the settings file is missing, the client takes its backup copy instead of starting with the defaults (and sending those to your account).
- Memnarch, the Warden and Blinkmoth Urn show a light only for artifacts on the table, no longer for those in your hand.
- **Bots know about 4,200 pairs of cards that are better together** (Doubling Season and Mycoloth, Skullclamp and Bitterblossom), and play towards them.
- Bots understand more of the graveyard: the second half of aftermath cards, mayhem, and cards like Muldrotha, Lurrus, Underworld Breach, Yawgmoth's Will, Past in Flames or Snapcaster Mage by what lies there.
- Bots count on the big creature in their hand when they weigh who wins the race: a tutor fetches the bomb for next turn, not a small creature for now.
- Bots play storm decks better: they pay for the big turn with fetch lands and Moxes, bargain Beseech the Mirror, stop Ad Nauseam once their hand wins, and no longer throw away Lotus Petal and their Moxes on the first turn. They also recognise 27 more tutors and fetch the land that pays for more of their hand.
- Bots cast Equipment and planeswalkers onto an empty board too (Skullclamp, Lightning Greaves, Elspeth), and see all a mana rock does: the card Commander's Sphere or Mind Stone draws, and Wild Growth as mana.
- **Bots see more of their spells:** Farewell or a charm is no longer passed over because it is known as a creature sweeper, an Impulse can be cast in their own turn when they have no land to play, and a spell that does nothing isn't cast just to use the mana. Languish and Toxic Deluge count only the creatures they really kill, and the life they cost. Removal with several targets (Hex, Decimate) counts all of them, X spells count with the mana there is, and Fact or Fiction, Disrupt Decorum and Fiend Hunter are understood. On a slow turn they no longer settle for the first few plays they find.
- Bots know what a Clone copies and what charge counters are for (Everflowing Chalice, kicked as often as they can pay), and Kozilek's Command no longer makes its Eldrazi Spawn for the opponent.
- Bots judge an Equipment, an Aura or an anthem by the creatures their deck still brings, the commander first, not as just another card.
- Bots keep the last piece of a win for their own turn more reliably, instead of spending it for 2 damage at the end of yours.
- Bots think about the attack in every plan they weigh: the same plays with and without it, also when they cast a creature or play their lands first.
- **Bots play against a hand they have seen:** after Gitaxian Probe, Peek or Glasses of Urza they think their turn through again, against your real cards. They value the look itself and no longer look at their own hand.
- Bots cast planeswalkers that help in combat right away before the attack (Minsc & Boo with a hasty Boo), and when they think ahead they expect you to clear a blocker out of the way with removal.
- Bots throw away fewer creatures in attacks: mana creatures stay home, they expect you to block a creature whose damage would finish you, and they see that a creature with Skullclamp is one you like to lose.
- Bots find better blocks, also when several creatures have to block together, and expect your best block when they attack.
- Bots find attacks with just the right creatures, not only with all or the safe ones; they count the life lifelink gives, and expect no trick from you where you may not cast one.
- Bots no longer cast a spell like Blaze for X = 0.
- **Bots look at your attack back before they attack:** what flies or tramples over their blockers, your commander's damage, and that you may remove a blocker. They no longer send everybody at low life and die to the answer.
- Bots attack at once with a creature nothing of yours can stop or kill, and no longer move Equipment onto the creature that already wears it.
- Bots weigh their hand by the mana they really have for it: a full hand they can't cast in time counts less, a Mox or Lotus Petal helps to cast the rest.
- Bots care more about their life the lower it is, count double strike twice and burn only once for each land.
- Bots no longer play a bounce land (Dormant Volcano, Azorius Chancery) when they have no land to return.
- Bots can win with Flash and Protean Hulk: they know which creatures Hulk has to bring out of the library.
- **Bots add up their burn:** two Lightning Bolts together now kill a big creature that one alone can't, instead of both going at your face.
- **Bots no longer click Mind Stone over and over:** a card that has to be tapped for its ability doesn't pay for it with its own mana any more. That also saves them thinking time.
- Bots no longer assume you always keep mana open for a Doom Blade: they expect the big creature instead when it does more.
- Bots understand exalted, bonuses for a creature that attacks or enters, Slivers, shield counters, energy and proliferate, also for the cards their deck still brings.
- Bots about to lose play out their storm turn even without a sure win, and a winning attack goes at you with every creature.
- Bots count the tokens their cards will make (Raise the Alarm, Bitterblossom every turn) when they judge an anthem, an Equipment or an Aura.
- Bots with a storm deck see Brain Freeze as a way to win, count on Ruby Medallion making the chain cheaper, let a tutor find the last spell, and keep rituals for the turn that needs them. Empty the Warrens counts as a finish. They take as many cards with Ad Nauseam as their life allows (it was one card), and use Lion's Eye Diamond while a tutor resolves.
- Bots understand 800 more cards: landwalk, fear and other evasion by who can really block it, Auras that goad, unearth, encore, undying, persist, myriad, populate, monstrous, and cycling no longer makes a creature look better than it is.
- Bots spend the counterspell they can best do without, know that Mana Leak does little against a lot of open mana, and choose their land by what the spells it casts do. At your end step they no longer throw away a card that wins them the game next turn.
- Bots with only an uncracked fetch land open now use it at your end step to cast the Brainstorm or flash creature they hold, and counter or remove what really matters instead of whatever costs three or more.
- Bots judge your cards by what they do for you: discard takes the card that helps you most, and Sol Ring, Signets and mana creatures count as targets.
- Several Doubling Cubes on the table no longer freeze the server.
- Drafts and Sealed events always start: a third one at the same time used to hang at "The draft is running...".
- **The website links to our Discord:** in the menu, on the home page and on the download page. No invite code yet? Ask for one there, in a private thread in #get-a-code.

## Version 2026.12.25.1516 · December 25, 2026
- **Ten more cards have their own looks:** Memnarch, the Warden, Wisdom of Ages, Dragonback Assault, Great Unclean One, Summons of Saruman, Saheeli, the Sun's Brilliance, Fateful Absence, Disorder in the Court, Reaper from the Abyss and Blinkmoth Urn.
- **MTG Commander for Linux:** the download page has a Linux button (64-bit, OpenGL 3.3). The Linux version plays the same game with the same files and updates itself like the Windows one.
- **Ten more cards have their own look:** Trumpeting Carnosaur, Call Forth the Tempest, Jarad, Golgari Lich Lord, Nighthawk Scavenger, Lathril, Blade of the Elves, Immaculate Magistrate, Hakoda, Selfless Commander, Indomitable Ancients, Villainous Wrath and Balor.
- Doubling Cube no longer lights up cards you can't pay for: one mana of any color doubled is the same color twice.
- **Long replays open in the browser version:** the replay of a long game could freeze the page. It now needs about a fifth of the memory, and shows how much is loaded.
- Question windows stay on the screen however much is in them: long lists of modes, many number lines and many triggers scroll, big fans of cards lie flatter (more than 24 cards in rows), and piles of many cards fit side by side.
- Choosing a card from graveyards (Betor, Animate Dead): the buttons always stay on the screen. Several graveyards lie two by two, a target picked before lies under the card that asks, and when it is still too much the cards scroll.
- Declare blockers at a table of 3-4: other players' blockers no longer lie over your fights, and Undo and Reset take back only your own blocks (they took the others' blocks out as well).
- **And another ten cards with their own look:** Séance Board, Burning-Rune Demon, Omnath, Locus of Mana (it glows stronger the more green mana you save up), Wojek Investigator, Angelic Skirmisher, Sothera, the Supervoid, Dream Devourer, Cloud's Limit Break (a different strike for each tier), South Pole Voyager and Reunion of the House.

## Version 2026.12.25.0022 · December 25, 2026
- **Cyclonic Rift** starts without a hitch: its storm builds up over a few frames, and its pictures and sounds now load behind the loading screen. The loading screen also catches more pictures of many other cards' effects.
- **Ten new menu backgrounds** in 4K, in the rotation behind the menus and on the loading screen.
- **Avatar and sleeve in one step:** Profile now opens one window with pictures only, starting with the 30 newest (legendary creatures and planeswalkers for the avatar, any card for the sleeve). Search or filter for any other card and click the art you want. Avatars are creatures and planeswalkers only.
- **Favorite lands, all five at once:** "Choose all five" shows the basics of a set that belong together, over 600 sets of five, searchable by set, year or artist. Clicking a single land still changes only that one. Your favorites now follow your account to other PCs.
- **Share your settings:** Profile, Account: your settings as a code or a file, and a friend's to take over. You choose which parts (look, avatar and lands, gameplay, keys, sound, deck builder), and Undo brings your own back.
- **Change your player name:** Profile, Account. Your login, decks, stats and seasons stay, and your old name stays reserved for you.
- **Clash screen:** a Commander game opens with its commanders. Each one flashes up with its deck's name, all of them crash together, then each flies to its seat's command zone. A click skips it (for you only); Settings, Graphics turns it off.
- Main menu: Play's icon and diamond no longer turn dark when the theme changes (or your settings arrive after the login)
- **Finding a card in a search window** (library, graveyard, exile): the filter no longer hides the other cards. What it finds moves to the top rows and glows light blue (your picks stay gold), the rest is dimmed.
- Bots know what about 4,000 more cards do: they tried them out on made-up tables and remember what changed, for cards whose text they can't read.
- Bots learn from the games they sit in: they see what a card changed on the table, whoever played it, and remember it for the next game. No names and no hidden cards are kept.
- Bots know more than 1,100 combos: a card that completes one with what they have is worth more to them.
- **Bots play their combos out:** when they have the pieces and the mana, they win the game with them. Pieces that work from the graveyard count too.
- Bots look for the combos in their deck: they search for the missing piece, draw toward it and keep opening hands that have one. With two tutors they play the first piece right away instead of fetching both.
- **Bots play storm turns:** rituals and card draw first, the storm card or burn at the end. If the turn can't win, they keep the cards for one that can.
- Bots treat milling as a way to win and watch their own library, and weigh a big board now against cards that pay off over a long game.
- Bots choose better what to sacrifice or discard: what they need least, not the first card of the list.
- Bots use scry and surveil: they look for the card they need, keep it on top and send the others away.
- Bots order the top of their library with Ponder and Sensei's Divining Top, shuffle poor cards away, and no longer look again at cards they already know.
- Bots put the right two cards back with Brainstorm: what they need least, and spare cards first when a fetch land can shuffle them away.
- Bots know what their cards still do from the graveyard (flashback, escape, embalm and more): with surveil they put such cards there, and creatures their reanimation spells can bring back.
- Bots can use a second Equipment that has the same equip cost as the first, and miss fewer winning storm turns.
- **Bots understand more resources:** energy, the monarch, Vehicles and their crew, attack taxes like Ghostly Prison, and what a removal spell gives its victim (Path to Exile, Beast Within).
- **Bots understand Auras, Equipment and lasting abilities:** they put an Aura where it does the most (Pacifism on your biggest threat), and know what it is worth when all their creatures fly or their spells cost less.
- **Bots keep creatures with flash and instant card draw for the other players' turns**, usually until an end step, instead of casting them in their own turn for nothing.
- Bots aim each part of a card with several modes on its own: Kozilek's Command no longer lets you draw the card. They also skip modes that do nothing when X is 0.
- Bots no longer attack with creatures without power when nothing comes of it.
- Destined Confrontation: you can only keep creatures with total power 4 or less, as the card says.
- Clarion Ultimatum: you choose five permanents (it asked for all of them) and find at most one card for each; two with the same name find two.
- Throne of the Grim Captain: crafting needs a Dinosaur, a Merfolk, a Pirate and a Vampire; any four of them were enough before.
- Website and trailer: the draft and Sealed clips show real boosters now: a Star Trek draft, a draft of The Hobbit and a Bloomburrow Sealed pool with its deck.
- Website: new pictures and clips on the current boards, a section with the boards that move, and up-to-date numbers (42 themes, 50 boards), a 90-second trailer on the home page, and deck scores and emotes on the Features page.
- Whims of the Fates: the question for your second pile no longer offers the permanents already in your first pile.
- **Several triggers at once:** a game could freeze when Cataclysmic Gearhulk's or a similar card's trigger came together with another of your triggers. Now you are asked for the order.
- **Bots** plan what their permanents can do together with the cards in their hand (attaching Equipment, for example), and keep the mana for burn that wins after the attack.
- **Bots** name a creature type or card type that fits their board, their deck and yours, and choose the better of two piles. Naming a card no longer makes them stall.
- The stack preview of a trigger that makes a player choose without saying "choose" (Sunken Hope) now says who chooses, instead of showing nothing after a long think.
- **Draft bots** know that newer sets have 14 cards in a booster, and no longer mark removal down once they have enough of it.
- **Draft bots** favor creatures over other cards only when their deck is falling short of creatures, no longer from the first card on.
- **Draft bots** recognize mana fixing far better: Signets, Banners, Lockets, the clan Monuments and lands that fetch a basic of certain types now count, and mana that only works for a few cards (Mox Jasper without a Dragon) no longer does.
- **Aborted games** (an admin ends the game, or a bot froze) no longer count: before, one player was named the winner and everyone else got a loss, in a season too. A season match that was aborted can be played again.
- **Word of Command:** when the chosen card can't be played, the game log no longer tells the whole table which card it was.
- **Draft bots** pick better in 85 older sets (Innistrad, Ravnica, Theros, Zendikar Rising and others): they now use our own card grades all through the draft; before, they went back to an old pick order once they had settled on their colors.
- **Draft bots** splash a third color more readily when their deck can afford it, most of all in three-color sets like Khans of Tarkir.
- **Meme emotes:** a new Memes section among the emotes, five famous memes with Magic characters: This is fine (Goblin Guide), Disaster girl (Young Pyromancer), Surprised (Fblthp), Pointing (Sakashima, three of him) and Looking away (Kird Ape). They play as a small picture beside your portrait: the scene, then the joke. Players on an older version don't see them.
- **Four more meme emotes:** Distracted (Jace, Vraska and Liliana on a Ravnica street), Yelling at the cat (Chandra, Nissa and Ajani), No / yes (Wind Drake), Two buttons (Goblin Electromancer), Think about it (Norin the Wary) and Nervous sweating (Dack Fayden). The meme pictures also take much less room in the download.
- **Deck power:** a deck with a card that chooses a color (Caged Sun, Nykthos) could get a wrong power when two decks were rated at the same moment. Each deck is now rated on its own. Such cards also no longer count as better than average in every deck: about 5 points less, 14 at most.
- Winged entrances (17 older ones, from Exemplar of Light to Atraxa): the wings start at the card's edge and grow with the creature's power and toughness; none got smaller.
- Windows with several questions: a chosen option lights up in your theme's color, like in every other window.
- Every printing of every card is copied to our own server (standard picture and battlefield art), so other artworks load from there too and no longer depend on Scryfall.
- Fixed the known causes of a rare game error at the table ("Game error", 10 times since October).
- Card pictures keep loading after a connection fails at once; before, no new ones came until the next start.
- A card picture that had to be searched for and then failed to load is asked for again a little later; before, it stayed a red X.
- Bots see wins that take two or three of their turns, in duels and at bigger tables (they may think up to 30 seconds for it, once a turn): they keep Overrun until the creatures are there, put down the first half of a combo, and aim burn at you when it adds up.
- Bots no longer think a whole turn over after every card they draw: only the new cards are looked at, briefly (long turns with many draw spells take about half as long).
- Bots understand planeswalker ultimates and emblems: they build up to them and use them to win (Ral, Crackling Wit's storm turn), and they no longer throw away a card at your end step that wins the game on their next turn.
- Bots hold on to combo pieces on your turn too, at bigger tables as well, unless they need the card to survive; and they stop thinking long over one small question after another on big boards.
- When a bot can finish you off, it sends everything at you instead of splitting its attack with your planeswalker, and it expects you to remove the attacker that would kill you.
- Bots fetch the right card with a tutor: the burn that wins, the answer that saves them, the missing half of a combo, a land when they are short.
- Bots plan their second main phase: they attack first and cast afterwards what can wait, like burn that finishes off a blocker.
- Bots use your turn better: Fog when your attack would kill them, burn, tokens and abilities at your end step instead of idle mana.
- Bots pay correctly with dual lands, filter lands and Signets; some of their spells used to go back to hand.
- Bots answer your spells better: the right counterspell, and a last use, sacrifice or rescue for a creature about to die.
- Bots reckon with the card you may draw next: at low life they gain life before adding a creature, keep a creature in hand against a likely board wipe, and keep a spare blocker.
- Bots decide about their opening hand by how it would win, turn by turn, in duels and in Commander: lands and colors they can really use, cards that make their spells cheaper, and a free mulligan only for a clearly better hand. When it is close they try out more hands and take the better number, so a hand without lands goes back more often.
- Bots block with lands and vehicles that became creatures, and answer with spells cast from the graveyard (flashback).
- Bots no longer pass with a clearly better play in hand, and use abilities that do nothing less often.
- Bots use abilities with a target that they used to skip as pointless, and no longer play carelessly when they are far behind.
- Leylines that start the game on the battlefield: the game log no longer names a Leyline from another player's hand.
- Replays: the "AI view" curve works with the new bots: where each player stands through the game, with a red mark where a bot expected much more than came, and what it really played there (with extra costs it chose).
- Vivien, Arkbow Ranger's +1 and Ajani, Sleeper Agent's -3 can be used again when there is no creature to target.
- Choosing on the table with a long question (Slaughter the Strong): the question is cut with "…" (all of it on hover), so "Choose none", "Done" and "Whole table" stay on screen.
- Cascade shows its real cards: the skipped ones flash by off the library, the card it hits rises out of a whirlpool (before: each card shown for over a second).
- Fewer freezes: many triggers at once (a dozen tokens with Ajani's Welcome) no longer stop the picture, the loading screen now also loads the commanders' figures and all effect scripts, so a commander's first entrance starts smoothly, and rejoining a game right after starting the client no longer hangs for seconds.
- Behind the scenes: when the game stands still for a moment, the client log now says which effects, sounds and files were behind it.
- Custom card art chosen for a deck shows only in games you play with that deck: drafts, replays and watched games no longer take over the last opened deck's choices, and a game rejoined after a restart keeps its own.
- "About this format": the brackets have the same colors as in the deck builder and the deck lists (1 blue, 2 green).
- Behind the scenes: effects no longer fill the client log with "freed" messages when a card leaves the table early.
- Game log: "using alternative casting costs" and "without paying its mana costs" only appear for casts that really used them (Force of Vigor paid with mana still said so after an earlier free cast).
- Draft and Sealed tables: the server checks that a deck holds only cards from your own pool (plus basic lands). If not, the deck builder stays open and names the cards.
- Deck builder: Griselbrand and Demonic Consultation are marked as Game Changers for everyone (Wizards' list of December 14); some clients still had the old answer saved.
- Superior Spider-Man copying another Superior Spider-Man from a graveyard no longer makes the game stall for a moment (again: an XMage update had undone the fix).
- Kicker and other optional costs: the buttons say "Pay {1}{G}" and "Don't pay" instead of "Yes" and "No".
- Fights and "excess damage dealt this way" spells (Orbital Plunge, Lacerate Flesh, Torch the Witness and others) deal all of their damage to the creature now, not just enough to kill it. A lifelink creature that fights gains its full power in life, and the log shows the real amount. Spells that send the excess elsewhere "instead" (Ram Through, Flame Spill) work as before.
- A Room with both doors locked (one that left and came back, or was put onto the battlefield) shows its name on the table again; before, its label was empty.
- The old animated commander art clips are gone (76 MB smaller download): commanders enter with their cut-out, or their card art
- Gonti, Lord of Luxury: the card it peeks at flies over in its owner's sleeve (it was a plain dark rectangle)
- Effect pictures: 26 vaguely named ones renamed for what they show (no look changes), every picture described in the picture index
- Nine new general effect pictures for later looks: snowflakes, bones, thorn strips, storm clouds, a sandstorm, a crashing wave, a lava burst, stone crust and frost creeping over a card (sprite wave 4 done)
- New card looks (card review batch 147, planned with you first): Rise and Shine (blue light waking each artifact, four stars onto it; overloaded, a sun rising behind the table), Sunblast Angel (bronze-gold wings, a star on its staff; a white sun blast burning out each tapped creature), Trostani, Selesnya's Voice (a ring of light and leaves, three motes; life motes, a bloom on the populated copy), Palani's Hatcher (crest feathers; nest glows under its Eggs, a painted egg hatching each combat), Quicksilver Amulet (a golden swirl; quicksilver from the hand and a golden lion of light), Rampaging Brontodon (a quaking landing, crest feathers; green light from each land when it attacks), Liliana's Contract (violet smoke, demon eyes; four cards and a violet drain), Wall of Reverence (veils of light; a white life line at the end step), Solar Array (copper petals opening round a white sun), Defiler of Dreams (black-blue blade wings, its name in Phyrexian script; a blue thread to the hand)
- New card looks (card review batch 146, planned with you first): Starstorm (burning meteors onto each creature, more and bigger with X), Champions from Beyond (a rune circle and pillars of light; a pillar onto each Hero, a burst on the party's attackers), Mask of Griselbrand (smoke horns and red eyes; its death draw), The Masamune (one long white slash, black feathers), Radagast of Rhosgobel (painted songbirds circling him), Bloodgift Demon (red wings, red smoke from its goblet; its upkeep a thin blood line and a card), Soul of New Phyrexia (orange seams, its name in Phyrexian script, spikes and oil; its shield a shimmer on each permanent), Sower of Discord (dark wings, violet flames; violet lost life to the other player), Echocasting Symposium (a blue sphere, echoes of the target to its copy), Sharding Sphinx (blue wings, brass orbit rings; a thopter in brass cogs)
- New card looks (card review batch 145, planned with you first, effects only): Archfiend of Ifnir (a sandstorm, its wings; its trigger withers each enemy creature), Frostcliff Siege (a feather gust and ice under your creatures; its draw a feather to the hand), Consuming Aberration (an ooze ripple, shadow legs; its mill peels the libraries into the graveyards), Chainer, Nightmare Adept (his fire whip; flames at the graveyard; speed embers on the hasty creature), Brudiclad (its green core, oil, metal; green light to each copied token), Animist's Awakening (lands streaking down onto the battlefield, more with X), Herald of War (wings, rays, feathers; golden feathers when it attacks), Galvanic Iteration (red and blue lightning; an echo on the copy), Overlord of the Floodpits (a whirlpool with tentacles, a ripple when impending; its cards out of the water), Collective Effort (light from the tapped creatures, a shield strike, a shattering, golden counters). After your review: the Archfiend and the Herald get bigger wings starting at the card's edge, the Archfiend a fire ring and sand whirl, Brudiclad red veins, blue arcs and oil, Galvanic Iteration a plasma core with wild lightning in the middle, the Aberration ten insect legs a side and mandibles, the Overlord its head with red eyes rising behind it; the Archfiend's fire black and violet, insects in its black bile, Brudiclad's parts black and dripping oil
- Cancel (or Esc) backs out of a spell or ability at every step now: X, kicker, modes, a sacrifice, colors, targets, the split and the mana. Everything comes back: the card, the mana, tapped lands, the sacrificed creature. Bots are never offered it.
- Behind the scenes: both servers start so that game positions saved by an older version can still be opened.
- Behind the scenes: every theme is one entry in one table now, with a check that all its pictures are there. The themes look as before.
- Behind the scenes: the tools that build the painted boards are sorted into tools/boards, with their copied parts in one shared kit. No board changed.
- Behind the scenes: the moving boards' parts come from one small file per board now, checked against their effects. The boards look and move as before.
- Four card looks find your cards in a game again: The Scarab God's upkeep drain shows, Overwhelming Stampede and Purphoros, God of the Forge light up your creatures, Flare of Fortitude puts its shield glow on your permanents.
- Deck brackets: the Decks screen and the deck picker now share one kept list. Each had its own copy and overwrote the other's, so a bracket already worked out could vanish and be asked for again.
- Leaving a game in the middle of a suspend or plot showcase no longer lets it run on in the menu.
- Table: the bug report button no longer covers the "Full control" switch, and at four players the switch is no longer cut off at the screen's edge.
- After Back from a spell, the game no longer remembers that card for a later "which ability" question: it could answer one unasked.
- Settings → Sound has a Table ambience slider again: a quiet forest, rain, cave, night or campfire loop under the music at the table. It starts at 0 % (off); raise it to hear it.
- The table layouts nobody could pick any more (classic, focus, zoom, split left, split quad) are gone, also from the UI Review's sample table and the layout editor; at 3-4 players the gold veins between the seats keep their own shape again (the quad split's code had flattened them).
- The "you die to this attack" warning reckons combat as the attack lanes show it: a creature whose text gives *other* creatures trample no longer counts as trampling over its blocker itself (it could warn of a lethal attack that wasn't), double strike counts twice in the lanes too, and a creature dealing damage by its toughness counts that.
- While another player controls your turn (Mindslaver, Sorin Markov, Emrakul, the Promised End ...), a plate over your hand now says who controls it and plays your cards; before, only the controlling player had one.
- New card looks (card review batch 144, all light and motion, no paintings): Will Riker, First in the Field (beamed down; his lands beamed in), The Kingpin of Crime (the table darkens, a heavy step; extort a dark-gold thread), General Chang (green disruptor flashes; his sacrifice green war-light to the Klingons), The Arkenstone (light spiralling in and bursting out to your creatures; its draw a star to the hand), Aetherflux Reservoir (aether streams filling it; its 50 damage a huge aether beam and explosion), Terrasymbiosis (a turquoise tide), Splendid Reclamation (vines and petals out of the graveyard, earth streaming back onto the battlefield), Mechanized Production (blueprint sigils, welding sparks), Door of Destinies (the door opening in a widening slit of light), Wayward Swordtooth (it lands: cracks, shockwave, stones, embers).
- Batch 144 reworked after review: Door of Destinies shows the door swinging open with light pouring out, The Arkenstone the gem bursting with light, Mechanized Production a walker machine assembling piece by piece (smaller ones at each copy), Splendid Reclamation is much bigger (a light column out of the graveyard, a petal storm, the lands crashing back in), and The Kingpin of Crime's extort uses the usual life-drain line; Wayward Swordtooth's and The Kingpin of Crime's landing shockwave waits until the card has landed and now rolls out visibly (it only flashed for a moment before)
- New card looks (card review batch 143): Ajani's Anguish (memory orbs; its X damage a violet-cored fire bolt, bigger with X), Zetalpa, Primal Dawn (golden wings, the sun, the earth trembling), Ancient Cellarspawn (antlers; its life loss green poison), Bedrock Tortoise (the temple on its shell), Treebeard, Gracious Host (the bark face, a food basket; his counters leaves), Baldin, Century Herdmaster (his hammer; his attack gold shields), Ikra Shidiqi (the jewelled cobra; her life gain a teal light), Wave of Reckoning (a pale wave; a spectral sword into each creature), Colfenor, the Last Yew (the old yew treefolk rising behind the card; his return a gold light to the hand), Fangorn, Tree Shepherd (great boughs; his attack green mana).
- Battlefield art comes from our own server now (the server copies Scryfall's art crops once, like the card pictures); when a crop isn't there, the art is cut from the full card instead of showing a red X. A Scryfall outage no longer makes pictures vanish, and the client stops asking Scryfall for a few minutes when it doesn't answer. The card keeps the art it shows meanwhile, and a missing picture is asked for again after a while.
- A discarded card (Thoughtseize, Inquisition ...) no longer lands on the graveyard, vanishes and comes back a moment later: it stays on the pile until the game's update has it there.
- Thoughtseize and other "look at a hand, pick a card" spells: the revealed-hand window after your pick no longer shows the card you just took (it showed there, then appeared in the graveyard later); it opens with the next update, without it.
- A lethal attack no longer shows the loser's life jump back up (a green +) and the whole damage again under the death look when the game's update comes late: the hits, then the death.
- Cards taken by an effect (a board wipe, a removal) no longer show up again on the battlefield for a moment before going to the graveyard when the game's update comes late: they stay gone until a newer table says they stayed (a flicker).
- Triggers no longer stop the game one by one: several triggers pop out of their cards and fly onto the stack together, their looks play alongside, and the game goes on at once (each still gets its moment on the stack before it resolves; no opponent "thinking" pause before a trigger). Settings → Graphics → Trigger looks overlap, on by default; off: as before.
- A spell another player is still paying for land by land: their card back now waits on the stack and the mana lines pour into it; it turns over into the spell once it is cast (and fades if the cast is cancelled), so the lines no longer end in nothing.
- Erode: its blinding flash is now the destruction itself. It plays when the creature or planeswalker is destroyed, not when Erode is cast, and the card goes in the flash instead of getting the normal destruction afterwards.
- Combat: a creature's hit on a creature or player is no longer cut short. When the table was laid out anew in the middle of a hit (a zoom, a held update), the creature stopped and slid back before it landed; now the hit plays to its end and the creature then goes to its new place.
- Mass exiles without a look of their own: each card now spirals into its owner's exile pile as the nova reaches it (they all flew off to one leftover corner, which looked like the old sideways wave).
### Changes
- The artworks window (avatar, sleeve, favorite lands, bot portraits) shows every artwork now, not only the first 175, and has a set filter (name, code or year) and All arts / Full art only / Normal frame only (full art counts borderless printings too).
- About 75 more mechanics have their own sound now, each picked by ear (echo, boast, bushido, reinforce, opus, dethrone, power-up, pack tactics, federation, epic and many more), one sound per moment instead of several stacked effects.
- Roots destroying a card groan like heavy wood as they pull tight, no more squeaky door hinge.
- Many more of your own triggers resolve by themselves, even while you hold a response: card draw on combat damage (Toski), damage to each opponent (Impact Tremors), land searches (Wood Elves), and triggers whose target you've already chosen (Reclamation Sage, Sun Titan, Blood Artist). So do triggers that hit every player (Fleshbag Marauder), optional payments (Mentor of the Meek), ones an opponent may pay for (Rhystic Study, Smothering Tithe), keywords such as cascade and storm, and small forced costs (City of Brass) while you stay at 5 life or more. You still make every choice. It still stops for evoke, upkeep costs, harm to your own things, and when you could copy the trigger. Full control asks every time, as before.
- Abilities and triggers on the stack are cards of their own now: the source's name and art, what kind of ability it is and only its text, laid out like a real card; full-art cards get a full-art one. Spells keep their printed card. Settings, Gameplay, "Ability cards on the stack" turns it off.
- Abilities of tokens, emblems, dungeons and helper cards (the Monarch, The Ring, Radiation) show the right picture on the stack; a pumped token keeps the picture it has on the table.
- The table runs much lighter: a crowded game of four takes a bit over half the time per frame, and nothing looks different.
- Big board wipes no longer freeze the game as they go off (Austere Command, Merciless Eviction, Martial Coup, Farewell and others).
- Wipes of more than 12 creatures: the 12 biggest you can see get the full effect, the others burn or dissolve without sparks, smoke and flying pieces of their own. Smaller wipes look as before.
- Wipes with a wave (Final Act, Fumigate, Fell the Mighty ...) left invisible pieces on the table until you left the game: gone now.
- Commander Brackets as Wizards changed them on December 14: 2 Battlecruiser, 3 Clash, 4 High-Power, 5 Unlimited. Bracket 3 allows up to three Game Changers but none of them fast mana and no two-card combos; bracket 4 up to six, three of them fast mana; more than that or mass land denial is bracket 5. Your decks' brackets are worked out again.
- Game Changers: Griselbrand, Sylvan Primordial, Entomb, Demonic Consultation, Tainted Pact, Displacer Kitten, Mana Drain, Mox Opal, Mox Amber and Gemstone Caverns are new; Biorhythm, Coalition Victory, Consecrated Sphinx and Panoptic Mirror are off. The whole list by category is in the format's info (the i).
- Ban lists: Griselbrand and Sylvan Primordial are legal in Commander. Pioneer bans Wildgrowth Walker, Badgermole Cub, Academic Dispute and Monstrous Rage and frees Amalia Benavides Aguirre; Modern bans Basking Broodscale and Malevolent Rumble (November 30). Past Formats has the new periods. Also caught up: Expressive Iteration and Winota banned in Pioneer, Expressive Iteration and White Plume Adventurer in Legacy, Monastery Mentor restricted in Vintage.
- Create table has a Bot strength choice (Easy to Very hard) for that table; it starts at your Gameplay setting, and everyone at the table sees it. Bots in the matches after a table's draft play at it too.
- Profile: the avatar and the art sleeve are chosen with a Search a card button: a window where the matching cards show their art, a click picks one. Favorite lands moved up under the sleeve; the account options (password, login email, log out) have their own Account tab.
- Settings tidied: the Display page is gone. Your looks (the table's theme and board, the font, the mouse cursor, the menu background) are in your Profile, which opens from the in-game menu and from a Profile button in Settings; Window and Resolution are in Graphics; the table and card options are in Gameplay.
- A Graphics page in Settings: image quality, enter effects (on, only commanders, off), trigger looks (on, only a basic glow, off) and the commander entrance in one place.
- New boards: a pirate captain's table (Ixalan), a vampire feast table and a cathar war table (Innistrad) and a storybook castle table (Eldraine), in Profile, Board. Games with Ixalan, Eldraine, Crimson Vow or Midnight Hunt decks play on them.
- New themes: Ixalan (ship's oak, brass, rope and sailcloth) and Eldraine (royal blue, gilded roses and ivy), each with its own table, window frames, buttons and portrait ring.
- More boards and themes: Theros (an oracle's offering table), Kaladesh (an inventor's workbench), Duskmourn (a haunted dining table), New Capenna (an art-deco card table) and Kamigawa (a lacquer tea table), each a board in Profile, Board, and a theme with its own window frames, buttons and portrait ring. Games with decks from those sets play on their board.
- Four more tables: a Star Trek command table, a Kessig hunter's table, a Nephalia harbour table and Jace's table (Reality Fracture), in Profile, Board. Star Trek and Reality Fracture decks now play on theirs, and both have their own theme.
- The Golgari board is reworked: the same quiet mossy court, now with straight lines, the guild symbol as an old bronze seal in the middle, waterfalls running into straight channels and clearer ruins at the back.
- The Selesnya board moves now: autumn leaves fall, butterflies fly between the flowers, sunlight wanders over the arches, the little lights twinkle and the trees stir. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Stensia board (landscape) is a new painting of the vampire ballroom, and it moves: every candle flickers, the hearth burns, clouds and bats pass the window and the curtains stir. Now and then a vampire hovers before the moon, and someone looks out of the mirror. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Gavony board (landscape) is a new painting of the cathedral square, and it moves: maple leaves fall, banners sway, lanterns flicker, the fountain runs and mist drifts over the town. Crows pass, and a large one flies off over the roofs. Very rarely a vampire, a werewolf or Mr Hyde shows up in the distance. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Hanweir board (landscape) is a new painting of the round town yard behind the palisade, under a stormy autumn sky, and it moves: the storm clouds circle slowly, crows sit on the stakes and now and then fly out over the fields and come back, leaves fall from the old tree, smoke rises from the chimneys, the grass, the tree and the straw stir in the wind, lanterns flicker and the barn door creaks. Sometimes a gap of light wanders over the far fields, and very rarely a mouse scurries along the barn into its door. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Stensia table has more to see and moves now: blood drips from the dagger onto the runner, a half-open invitation and a black feather lie among the things on the table, the candle flames flicker with thin smoke, candlelight plays on the wine in the glasses, and now and then a rose petal drifts down onto the table. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Gavony table has more to see and moves now: a cathar's tricorne with Avacyn's Collar instead of the helmet, the Collar on the tabard, an open prayer book, silver bolts beside the crossbow and a vial of holy water; the hourglass stands upright and its sand runs, the window light drifts slowly over the table with dust in it, the lantern and the candles flicker and the holy water glows faintly. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Nephalia table has more to see and moves now: a rune-marked route on the sea chart with a red X and a dagger pinning it, a brass key with a lighthouse bow, a seawater puddle with kelp, a sealed note in the coin pouch and an Eldrazi-touched specimen in the jar (the ship in the bottle is gone); the lantern's ghost flame curls, the flask bubbles and glows, mist creeps at the edges, the compass needle swings now and then, the black pearl glints and drops ripple in the puddle. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Kessig table moves now: the lantern flickers, mist creeps in at the forest edge, a moth comes out from behind the mug to rest on the lantern, the cider bubbles and the carved pumpkin's face flickers. Settings > Gameplay > "Moving boards" makes it stand still.
- The Bloomburrow meadow moves now: wind runs over the grass in slow wavy gusts, the flowers at the edge bend and sway in it, the petals on the ground stir, sunbeams slant in from the top left with dappled light and glinting pollen, butterflies in changing colours flit between the flowers, and now and then dandelion seeds lift off the clock and drift away. Settings > Gameplay > "Moving boards" makes it stand still.
- The Star Trek command table moves now: stars drift past the windows and now and then the ship jumps to warp with a flash over the table, the hologram planet turns with a light running round its ring, the rail lights breathe, a light travels the course on the star charts, the crystals, the geode and the model ship's nacelles glow, and steam rises from the tea. Settings > Gameplay > "Moving boards" makes it stand still.
- The Reality Fracture board is new: a ruined slate plaza floating over the five lands' worlds, its edges collapsed into tears you look down through (forest, stormy sea, swamp, red crags, dusk plains), the set symbol laid into the floor as a stone inlay, a broken colonnade round the edge. It moves: dust drifts over the slabs, mist moves in the tears, broken blocks hover over them, and now and then a chip breaks off a rim and falls in with a trail of dust. Settings > Gameplay > "Moving boards" makes it stand still.
- Jace's table (Reality Fracture) moves: the sky drifts in the crack in the table and lightning crackles along it now and then, the storm churns in the crystal ball with a flash now and then, the candle flickers and the coffee steams, the window light drifts over the desk with dust in it, the illusion city in the book glows and wavers, and the four worlds in the broken mirror live (forest light, desert heat, waves, city lights). Off with "Moving boards" in Settings.
- The Strixhaven study desk has a book of each college now (Witherbloom, Quandrix, Prismari, Lorehold, Silverquill) and moves: window light drifting with dust, the candle, the armillary's orb swirling, glints on the Quandrix crystal and the inkwell, the Prismari cover's swirls flowing; and now and then, rarely, a band of glowing runes spelling one of its college's spells rises out of a book, glides along the desk's edge with a wispy trail in the college's colours and melts into mist. Off with "Moving boards" in Settings.
- The board and theme pictures in Profile show the current boards again (the repainted guild halls, the new Innistrad landscapes, Reality Fracture; the Strixhaven colleges show the study desk and the Tarkir clans the war table)
- The Hobbit table moves: leaf shadows sway over the patches of sunlight with dust in the light, the tea steams and the leaf in it turns, the candle flickers, the sprigs and the leaves on the table stir, the coins glint, and now and then an autumn leaf drifts down. Rarely Sting's blade glows cold blue, or the ring wakes: its gold turns fiery, the inscription lights up round the band in Tengwar and the room dims (never both at once)
- The Kamigawa tea table moves: the neon city in the window pulses and flickers with lights running along its rail, the light behind the shoji breathes, the cherry blossoms sway and now and then a petal drifts down, the tea steams, the stone lantern's kami flame flickers, the incense smoke weaves up and the bonsai stirs. Rarely a hover car crosses the city, a paper crane lifts off the table and settles, or a kami's shadow glides past behind the shoji (never two at once)
- The Duskmourn haunted dining table moves: the sickly green window light breathes with dust in it and now and then a shadow passes through it, the candles flicker with thin threads of smoke, the cobwebs and lace stir, a cold glint runs along the broken mirror's cracks, a dried petal sometimes drops from the dead rose, and now and then a spider runs out of the lace and back. Rarely the doll's eyes glow, a pale woman shows in the broken mirror, a dark figure stands in the old photograph's window, the telephone rings twice in its cradle, or all the candles gutter as the room dims; very rarely Valgavoth's shadow falls over the whole table (never two at once)
- The Ixalan pirate captain's table moves: the ship rolls, so the sea-green window light slides slowly across the table and back with the sea's reflections rippling in it, the lantern flame flickers with its warm light swaying, a gleam slides over the grog, the jungle leaves, the feather and the map's rolled top stir in the sea breeze, gold glints on the coins and the idol, and the compass needle trembles. Rarely the idol's eyes burn and its gold lights up, the compass needle spins wildly and settles, a coin slips off the pile, rolls and spins down on the table, the spyglass lens flashes, a gull's shadow flits through the window light or a dinosaur's head passes outside, its shadow sliding through the light; very rarely a big wave throws the light far across the table and back (never two at once)
- The Eldraine storybook castle table moves: in the open storybook clouds drift past the glowing sun and the river glitters under the bridge, the forest page's mushrooms glow faintly with sparks drifting between the trees, the candles flicker with thin threads of smoke, steam rises from the porridge, the crown's gems, the goblet and the glass slipper glint, the leaves stir, a glimmer runs along the spindle's loose thread, the frog prince breathes, the banner stirs and a dried petal drifts down now and then. Rarely the frog blinks and puffs its throat, fairy dust swirls round the glass slipper, eyes open in the dark of the forest page, a sickly green sheen creeps over the apple, the spindle turns by itself, the gingerbread house's window and door light up with puffs from its chimney, or the crown's gems light one after another; very rarely a fairy's light flies out of the storybook along the table to the slipper (never two at once)
- The Kaladesh inventor's workbench moves: aether swirls in the glass tube, bubbles rise in the blue and amber bottles, the window light breathes with dust in it, the thopter's wings quiver and light runs along their gold veins while its eye lenses glow, steam rises from the chai with the star anise and cardamom turning slowly on it, the marigolds, the cloth and the silk scarves stir, brass glints, a highlight slides over the magnifier, now and then an aether-blue light traces the blueprint, a soft spark jumps between the machine's probes and aether runs along its pipes. Rarely the wind-up beetle's key turns and it glows teal through its filigree, the thopter beats its wings, the loose gears whirl, the copper spring bounces, or an aether surge flares the tube and runs down the pipe into sparking probes; very rarely a thopter's shadow crosses the window light (never two at once)
- The New Capenna card table moves: the cigarette's ember glows with a thin thread of smoke rising along the painted smoke, light shimmers through the whisky and the decanter, the ice cubes glint, a gleam and small sparkles play on the martini, gold glints on the coins, the pocket watch, the cigarette case and the mask, a sheen runs along the pearls, the rose and the mask's feathers stir, the red and violet lights along the rims breathe, a sheen moves on the hat band and the banknotes' edges flutter. Rarely a coin slips off the pile and rolls away, light sweeps over the pocket watch, a glow flickers behind the mask's eyes, or a petal drops from the rose; very rarely a passing car's headlights sweep across the table (never two at once)
- The Theros table is new: instead of plain ancient Greece it now belongs to Theros, a marble table whose rim is a band of Nyx, the starry night the gods and their enchantment creatures are made of, a deep blue tapestry stitched with gold and violet star threads, a golden sun idol, a Returned's gold mask, coins and olive branches; it moves: the band of Nyx slowly drifts with its stars twinkling, the star knots in the stitching glimmer, a sheen passes over the sun idol and the mask, the coins glint, the olive leaves stir and now and then a small shooting star runs along a stitched thread. Rarely the sun idol warms, its light spreading along the rays, or a faint glow shows behind the mask's eyes (never both at once)
- The Theros theme's picture in Profile, Theme now shows the new Nyx table instead of the old offering table
- The Abzan theme has its own table: an Abzan elder's council table with a deep green cloth, the clan sign painted on it in four broad brush strokes, a border woven with white chevrons and diamonds, a branch of the Kin-Tree with white, green and black pennants, curved sabers on green and white cloth, an hourglass, a falconer's glove and a bowl of amber. It is also in Profile, Board, as "Khans of Tarkir – Abzan (table)". It moves: the Kin-Tree's leaves stir, its pennants sway on their string, sand runs in the hourglass, a warm glow breathes in the amber and glints run along the sabers
- The Abzan landscape is back, newly painted as a close view: the sand at the foot of the Kin-Tree before the fortress wall, where two travellers sit to play, a curved saber on a white cloth, a cloak, a waterskin and a bowl of dates beside them. Light falls through the leaves and shifts over the sand, leaf shadows sway, the grass along the wall stirs, the banner's fringe moves, fine sand drifts off the heaps and now and then a leaf drifts down. In Profile, Board, as "Khans of Tarkir – Abzan (landscape)"; the Abzan theme's picture shows the landscape and the table split diagonally
- The Jeskai theme has its own table: a Jeskai master's study table with a deep red runner, the clan sign painted on it large and faint, the monastery and misty peaks beyond, the Ascendancy flame burning on water among lotus blossoms, a glaive and a meteor hammer on a blue robe, a tea set, a feather and a bell, and the Jeskai Way unrolled with brush and inkstone. In Profile, Board, as "Khans of Tarkir – Jeskai (table)". It moves: the flame burns and sparks rise, the water in the basin ripples, the pennants stir, the distant waterfalls run, steam curls from the tea and glints run along the glaive
- The Jeskai landscape is back, newly painted as a close view: a small temple courtyard high in the mountains in late winter, with a moon gate onto snowy peaks, a red pillar, a water channel winding past the old peach tree in blossom, snow in the corners and a fire pan burning. The water runs, steam rises over it, the blossom stirs, now and then a petal drifts down, and the fire lives. In Profile, Board, as "Khans of Tarkir – Jeskai (landscape)"; the Jeskai theme's picture shows the landscape and the table split diagonally
- The Sultai theme has its own table: a Sultai khan's gaming table of deep purple velvet with the clan sign woven faint in gold, gilded snake-scale rails with cobra heads, the jungle palace's golden towers beyond, a chest spilling gold and gems, a jade cobra, a skull crowned with candles, a poisoned dagger and a bowl of fruit. In Profile, Board, as "Khans of Tarkir – Sultai (table)". It moves: the candles on the skull flicker, incense curls from the censer, the palms stir and glints run over the gold
- The Sultai landscape is back, newly painted as a close view: a carved sandstone terrace of the jungle palace beside its great reflecting pool, a gilded naga balustrade rising into a seven-headed cobra, the golden towers mirrored in the water, a giant tree's roots, a purple parasol hung with bells, silk cushions and a gold platter of fruit. The water drifts and the reflections waver, a little stream runs over the roots, the lamp's incense rises, and now and then a golden leaf drifts down. In Profile, Board, as "Khans of Tarkir – Sultai (landscape)"; the Sultai theme's picture shows the landscape and the table split diagonally
- The Mardu theme has its own table: a war table of red hide stretched on a rough wooden frame, the clan sign faint in its middle, the steppe at sunset beyond with pennants, the burning camp and the wind-carved rock, and a horned helm, a horned skull, a war horn and a bowl of coals in the corners. In Profile, Board, as "Khans of Tarkir – Mardu (table)". It moves: the coals glow and spark, the pennants flutter, smoke rises over the camp and the ribbons stir
- The Mardu landscape is back, newly painted as a close view: the trampled ground on a windswept rise above the horde's camp, a fire under an arch of great tusks, a war saddle, a lance and a shield, a horned helm on a fur and a sack of plunder. The red and black streamers fly from their posts in the wind, the fire and its sparks are blown along with them, and the grass bends in waves. In Profile, Board, as "Khans of Tarkir – Mardu (landscape)"; the Mardu theme's picture shows the landscape and the table split diagonally
- The Temur theme has its own table: the Khans war table repainted as the Temur hut table, in warm browns: a wool cloth with the clan's claw stitched faint, a frosted dragon skull with ice crystals, furs, a frosted bow, a bone axe, dragon teeth and an oil lamp whose small flame flickers in its glass. In Profile, Board, as "Khans of Tarkir – Temur (table)"; the Khans theme keeps the old war table
- The Temur landscape is back, newly painted as a close view: a frozen mountain lake by the clan's camp in the bones of a dragon, two tents glowing between the skull's jaws, the ribs rising out of the snowy shore, pines, ice crystals, a bear fur with an axe and an antler, and an ice-fishing hole. Light flickers in the tents and smoke rises from them, snow blows off the shore and drifts along the lake's edges, the pines stir and the water moves in the fishing hole. In Profile, Board, as "Khans of Tarkir – Temur (landscape)"; the Temur theme's picture shows the landscape and the table split diagonally
- Every Strixhaven college has its own table now, a student's table in a dorm room with a stack of books and scrolls, and each one moves. In Profile, Board, as "Strixhaven – <college> (table)"; the college themes play on them, and the plain Strixhaven study desk stays as the set board
- Quandrix: a turquoise crystal turns and floats over a brass stand, beside a terrarium, a nautilus shell and compasses; ivy stirs by the fractal window
- Silverquill: lines of ink are drawn up out of the silver inkwell like pen strokes, curling and forking, drip off their curls, pop into droplets and fade away from the bottom; three candles burn beside the books and a page of ink runes
- Witherbloom: green brew bubbles and steams in the cauldron, a potion vial glows, dust drifts in the sunbeams and the hanging herbs stir
- Prismari: a living flame burns inside a glass jar beside the palette, the brushes and an ice sculpture that catches the light
- Lorehold: a spirit flame burns inside the bronze lantern, behind its glass, beside a stone tablet, potsherds, a map and an astrolabe
- The two old Star Trek bridge boards (TNG) are gone; the Star Trek boards are now only the tables. If you had one picked, you play on the command table.
- The theme pictures for Stensia, Gavony, Nephalia and Kessig now show both of their boards, the landscape and the table, split diagonally.
- The Innistrad Kessig board (landscape) is a new painting of a moonlit clearing in the Ulvenwald, and it moves: the brook flows slowly under the plank bridge, mist drifts through the trees, clouds pass the moon, smoke rises from the farmhouse chimney, the lamp and windows flicker and leaves fall. Very rarely a werewolf climbs up onto the rock of Kessig Wolf Run, peers down at the clearing and sometimes howls, and very rarely a giant Ulvenwald monstrosity walks far away in the mist beneath the moon. Settings > Gameplay > "Moving boards" makes it stand still.
- The Innistrad Nephalia board (landscape) is a new painting of a ruined terrace on the cliffs above a stormy bay, and it moves: waves break on the rocks, rain falls, lightning flickers through the clouds, mist drifts and candles burn at the graves. Now and then the ghosts of the drowned appear. Settings > Gameplay > "Moving boards" makes it stand still.
- The Gruul board moves now: banners and red rags sway in the wind, the coals in the fire pits glow and smoke, leaves stir, small green beetles run along the roots, and now and then a few birds cross the sky. Settings > Gameplay > "Moving boards" makes it stand still.
- The Dimir board moves now: the blue flames flicker, the light in the doorway swells and fades, mist drifts at the back, the water ripples along its edges, drops fall from the arches, and now and then somebody hooded passes the lit doorway. Settings > Gameplay > "Moving boards" makes it stand still.
- The Orzhov board moves now: the candles flicker, light wanders across the stained glass, the water runs down its channel, the bell sways a little and dust drifts in the light of the windows. Settings > Gameplay > "Moving boards" makes it stand still.
- The Rakdos board moves now: the fires burn in their bowls, the coals glow and fade, light flickers behind the windows, sparks rise, two hooks sway a little on their chains, and now and then eyes light up behind the masks in the stands. Settings > Gameplay > "Moving boards" makes it stand still.
- The Golgari board moves now: both waterfalls and the side channels flow, the light in the shrine swells softly, muddy drops fall from the arches now and then, and sometimes tiny beetles scurry along the walls. Settings > Gameplay > "Moving boards" makes it stand still.
- The Azorius board moves now: both waterfalls, their basins and the side channels flow. Settings > Gameplay > "Moving boards" makes it stand still.
- The Simic board is new, and it moves: a flooded court with the guild's tree in the floor, a domed laboratory, waterfalls and a cascade, bubbling growth tanks, softly pulsing windows, and water lilies along the edges. Settings > Gameplay > "Moving boards" makes it stand still.
- The Boros board is new, and it moves too: a fortress court with the guild's fist in the floor, molten metal falling from two great furnaces and flowing along the sides, a beacon fire and smoking chimneys. Settings > Gameplay > "Moving boards" makes it stand still.
- The Izzet board is new, and the first one that moves: an engine hall with the guild's dragon in the floor, two fans turning slowly, lightning jumping between the coils and bubbles rising in the glass pipes. Settings > Gameplay > "Moving boards" makes it stand still.
- The Gruul board is new: a clan's camp in the ruins of the city, with the guild's sign daubed on the broken floor, a crooked gate under a boar skull, hide banners, a post of horned skulls, and a giant tree whose roots creep over the slabs.
- The Rakdos board is new: a theatre pit under the guild's palace with the demon mask as a worn red seal in the floor, stands full of masked spectators, a curtained stage, a beast's den, ember trenches under great claws, and old blood on the slabs.
- The Dimir board is new: a drowned gothic crypt with the guild's spider and eye as a worn seal in the floor, old stone slabs showing through a foot of clear, dark water, tombs along the sides, and one doorway full of blue light.
- The Azorius board is new: a quiet slate court with the guild's triangle and maze as a worn seal in the middle, a gothic senate with a rose window and a library at the back, and a fountain house on each side whose water runs down a straight channel.
- The Selesnya board is the first garden court again, now with the guild's tree as a worn stone seal in the middle, and grass and wildflowers breaking through the old floor and growing into its creases.
- The Orzhov board has the guild's sun as worn gold on the round platform in the middle, and new corners at the front: carved marble railings, a reading desk with a ledger and books on the left, a candle stand and a strongbox on the right.
- Boards in two versions (Profile, Board): Stensia, Gavony, Nephalia and Kessig as landscape and table.
- Table halls: every table now sits in the lavish round council hall. 2 players get a long table, 3-4 a square one, 5-6 a new hexagonal one and 7-8 the round one, each painted to the hall's perspective, and the seat plaques sit right on the chairs.
- Smaller updates: the boards, emotes and menu art are now packs of their own, so an update that only changes the game's code downloads about 21 MB instead of 280 MB (the first update after this one fetches the three new packs once).
- Hard and Very hard bots in games of three or more compare their moves more fairly: each move is played out to the end of the turn, a player who wouldn't block counts as not blocking, and a bot can attack first and cast the card it held back afterwards.

### Fixes
- Autopay keeps mana creatures for last again: a creature making two mana (Undermountain Adventurer's {G}{G}) was tapped before open lands and mana rocks, so it couldn't attack. Sol Ring and other 2-mana rocks still go first when the cost needs both.
- Chandra, Chill of Compliance's +1 now reveals the card it puts into your hand from the graveyard.
- Triggers that ask you to discard a card ("you may discard a card. When you do ...", Inti, Seneschal of the Sun) stop for you again instead of resolving on their own, so you can play that card first.
- Controlling another player's turn (Mindslaver, Emrakul, the Promised End) works: their hand shows in your hand row with a plate saying whose turn you control, and you make their choices. Before, the bot kept playing its own turn and the game rolled back on some choices.
- New emotes: roll a D4 or a D6 (a real 3D die by your portrait, the number big over it). The coin flip now shows the big coin in the middle of the table too. Everyone sees the same result, and the log says who rolled or flipped what. Coin flips and rolls can be sent once every 5 seconds.
- Brainstorm puts back both cards in one go: mark the two cards in the hand window, numbered in the order they go on top, and confirm once (it asked for one card, then opened again for the second). The same for Jace, the Mind Sculptor, Brainstone, Brainsurge, Cavalier of Gales, Riverwise Augur, Harmonized Trio and Hidetsugu and Kairi.
- The Max button for X no longer counts mana multipliers twice: with Nyxbloom Ancient and three Forests it offered Walking Ballista X = 13 instead of 4 (also Mana Reflection, Mana Flare, Zendikar Resurgent, Gauntlet of Power and the like). The table and the new bot now use one calculation.
- Foretold cards: only their owner can look at them now. Before, anyone who had a foretell card of their own could look at every foretold card on the table, the opponents' too.
- A card revealed from your library and put into your hand (Growing Rites of Itlimoc) gets the revealed tag in your hand too, not only in the other players' view.
- "You may sacrifice an artifact or discard a card" (Chandra, Spark Hunter and 7 more): one choice of the two costs or Decline, not a yes/no first and then which.
- Ability icons on a card shrink to fit again when the card gets shorter (they were sized once for the taller card and ran past its bottom edge).
- Warhammer art for 44 Magic cards (the Inquisitor deck): new paintings in the real card frames, Imperial flavor text, Imperial names on the characters. Pick the card's Custom printing in the deck builder to use it. (The pictures are live since December 21.)
- A card can have several custom artworks now, and each deck keeps its own choice (one Custom tile per version in the art window). Suggest has "Use custom art for every card that has one" for a whole deck at once.
- Changing the theme during a game no longer leaves the hammer and rune circle of the old table on a painted board (Khans, for example); they also piled up with every change

## Version 2026.12.14.1806 · December 14, 2026
### Changes
- Bot strength: pick how strong the AI opponents at your tables play in Settings → Gameplay: Easy, Normal (the bots as before), Hard or Very hard. Hard and Very hard play their turn and their plans out before they act, in multiplayer games too.
- Bots in multiplayer games (Hard and Very hard) plan their turn around the attack they will really make: before, they often planned for an attack at another player. They also no longer think worse of a plan because their attackers are tapped after it.
- Bots in multiplayer games no longer plan to use a planeswalker twice in one turn, and no longer count on mana left over from their first main phase after the attack.
- Fixed: in games of three or more, a bot that ran out of thinking time could cause an error that set the game back to the start of its move.
- Bots think faster about cards with several modes to choose from and many possible targets (Rootcast Apprenticeship could hold a bot up for seconds).
- When their thinking time runs out in games of three or more, Hard and Very hard bots stop almost at once instead of finishing their calculation first.
- Hard and Very hard bots use a block they planned on their own turn only against the attack they planned it for. A bot that expected five attackers no longer lets one creature through that comes alone and that it could kill.
- Hard and Very hard bots no longer keep a creature home when it can attack and another one can still trade on your turn. A small difference between two plans no longer stops an attack.
- Hard and Very hard bots check that their blockers are still the ones they planned with, and decide afresh when every plan they tried loses.
- Hard and Very hard bots no longer count on mana left floating from an earlier step when they think turns ahead, neither for themselves nor for their opponents.
- Bots in multiplayer games no longer count a player who is out of the game while they think a turn through.
- Games of three: one opponent sits across from you, the other on your left (before: left and right, nobody across), the same as a table of four after a player is out.
- New format: Pauper. 60 cards, commons only (one common printing is enough), its ban list; the AI opponents play this week's Pauper tournament lists.
- Card pictures update themselves when Scryfall replaces one (a new set's preview scans, foreign-language first scans): the client and our picture server fetch a picture again when Scryfall's is newer.
- Autopay uses filter lands and Signets for real now (Shadowblood Ridge, Fetid Heath, Orzhov Signet were never picked), and taps a filter land for its colorless mana rather than leave it alone where it can only make colorless.
- 3-4 player games: when players are out, the others move together: two opponents left sit across and beside you, the last one moves across onto the duel table.
- The Orzhov board is repainted: a basilica hall in one true perspective with a round dais in the middle, a burgundy carpet up to an altar under a stained-glass rose window, stained-glass side windows, a panelled marble floor, and candles, gold, books and scrolls along the edges.
- The Azorius board is repainted: a sunlit law plaza after Hallowed Fountain, with fountains and their bronze dancers, sphinxes, broad stairs on both sides with a domed rotunda as their centrepiece, a diagonal slate floor with blue glass insets and a stepped dais in the middle.
- Second hand: the top card of your library you may play (Future Sight, Bolas's Citadel) stays there faded when it can't be played right now; Mayhem cards show only in the turn you discarded them; Scavenge cards show; cards you may cast from another player's graveyard stay listed.
- More Commander card looks: Old Gnawbone spreads spotted dragon wings and pours Treasure coins from the player it hits, Apex Devastator grows four necks out of its card (bird-dragon, lion, goat and sea serpent) and flips a card off your library for each cascade, Grand Crescendo shoots New Year's rockets that burst over the table, more and bigger with X, Eidolon of Blossoms opens a blossom of light, plus Taurean Mauler, Monologue Tax, Nettlecyst, Pest Infestation, Charismatic Conqueror and Exemplar of Light
- More Commander card looks: Cleansing Nova rolls a violent white shockwave over the table that blasts every card apart as it reaches them, Soul Shatter breaks the sacrificed creature into twisting violet shards, Luminous Broodmoth opens pale moth wings and sends little moths to the creatures it brings back, Exalted Sunborn unfolds emerald and magenta wings under a small sun, plus Twinflame, Enduring Courage, Twilight Prophet, Recruiter of the Guard, Sphere Grid and Electro, Assaulting Battery
- More Commander card looks: Scapeshift pops a meadow and trees up on your side, raises a water line over them and sends fish swimming through, Balefire Dragon opens black thorned wings in hellfire and sets every creature of the player it hits ablaze, Sephara circles a ring of swords round herself, The Eternity Elevator's pod shoots off the top of the screen, Goldvein Hydra grows gold-veined necks and bursts into Treasure when it dies, plus looks for Defense of the Heart, Chronicle of Victory, Elenda, the Dusk Rose, The Water Crystal and Echoes of Eternity.
- More Commander card looks: Atarka spreads dark wings with molten-gold spikes and flashes twice on each attacking Dragon, Scourge of Valkas hurls a fireball at its target, Archfiend of Depravity opens blood-red wings under great horns and smokes over the creatures it takes, Final Fortune turns an hourglass of red sand over its caster, Lizard Blades cross in blue lightning, plus looks for Ancient Silver Dragon, Sneak Attack, Uthros Research Craft, Dragonmaster Outcast and Corpsejack Menace.
- More Commander card looks: Defiler of Vigor's black wurm climbs up round its card like a snake round a tree, Desynchronization breaks every card it returns into blue pixels that form again in its owner's hand, Urza's Ruinous Blast brings a pillar of light down through gathering clouds and bursts into light and smoke before its destruction nova, Hydroid Krasis grows frilled sea-hydra necks, Masterwork of Ingenuity lights a ring of molten runes round itself, Drana and Defiler send big stars to each creature getting a counter, plus Bloodforged Battle-Axe, Smuggler's Surprise, Marionette Master and Sword of Vengeance
- More Commander card looks: Mirror Box shows its own picture in four painted mirrors round it, Anticausal Vestige hangs violet Eldrazi tentacles under its card, Goldlust Triad opens golden wings and sends big golden stars at each other opponent, Firemane Commando unfolds wings of rose-gold fire, Lithoform Engine rises as a dark rune monolith in blue lightning, plus Curiosity Crafter, Unstoppable Plan, Profane Tutor, Jaxis and Gala Greeters
- More Commander card looks: Ghalta and Mavren roars over its card and sends lifelink bats out when you attack, Doom Whisperer spreads tattered black wings under demon horns with clawed arms reaching out of its picture, The Last Agni Kai sends orange and blue fire at each other between the fighters, Casualties of War bursts in a teal blast over the table, Contagion Engine and Cordial Vampire send big stars onto every creature getting a counter, plus Mana Reflection, Drumbellower, Righteous Valkyrie and Bitterthorn
- Canadian Highlander card looks: the five Power Moxen raise their jewels, Blood Moon and Magus of the Moon bring up a huge blood-red moon and tint the screen red, Thoughtseize drains a pulsing stream out of its target, Invert Polarity strikes the spell with plasma beams and pulls it across, Eldritch Evolution's sacrifice bursts like emerge, plus Emperor of Bones, Noble Hierarch, Badgermole Cub, Scythecat Cub, Metamorphosis Fanatic and a small entrance for Qala, Ajani's Pridemate
- More Canadian Highlander card looks: Ouroboroid's bodies rise out of a sea of clouds along the bottom of the screen, Broadside Bombardiers fire a cannon and lob a cannonball when they boast, Brotherhood's End sweeps a burning shock ring over the table, plus Nethergoyf, Flame of Anor, Frenzied Baloth, White Plume Adventurer, Mole Man, Springheart Nantuko and Sylvan Safekeeper
- Still more Canadian Highlander card looks: Forth Eorlingas! brings the dawn over the whole table with an army riding in the dust (war horns, hooves, swords and war cries), Gifts Ungiven, Dress Down, Brightglass Gearhulk, Grief, Once Upon a Time, Death-Greeter's Champion, Fantastic Elasticity, Phelia and Inti
- Even more Canadian Highlander card looks: Leyline Binding wraps its target in five glowing bands of colour that squeeze it into exile, Bristly Bill's landfall blooms a cactus flower on the creature it grows, Fear of Missing Out drifts in on white smoke like a bad dream, Wight of the Reliquary rises from the grave among violet souls, Psychic Frog, Collector Ouphe's brass cage, Dreadhorde Arcanist, Oath of Druids' ancient tree, Urza's clouds and Guide of Souls' green aurora.
- Yet more Canadian Highlander card looks: Atraxa unfolds ivory Phyrexian wings and fans out the ten cards she reveals, Back to Basics hurls the five colours of Magic into every opponent, Molten Collapse drops molten rocks onto its target, Jennifer Walters bangs her gavel and bursts into She-Hulk in green gamma light, Tishana's Tidebinder raises a sea wave, Harbinger of the Seas floods the nonbasic lands, Retrofitter Foundry's little orb machines, Seasoned Dungeoneer's Undercity arch, Pre-War Formalwear's suit and Carnage Interpreter's bowler hat.
- Still more Canadian Highlander card looks: Screaming Nemesis rises in a crimson veil of screaming flame, Giver of Runes holds up its rune crystal in Mother of Runes' rune circle, Stifle snatches yellow lightning and flashes it over its counter rune, Lion's Eye Diamond cracks into three gold mana, Life from the Loam pulls three cards back from the graveyard, Salt Vampire's salt cellar, Caves of Chaos Adventurer's cave crystals, Thundertrap Trainer's and Stingcaster Mage's lightning and Spellseeker's golden search.
- More Canadian Highlander card looks: Archon of Emeria and Detective's Phoenix unfold wings sized to the creature, Whir of Invention whirls brass cogs round blue aether, Orim's Chant and the Archon seal each opponent with rings of light, Defense Grid's green energy grid, Personal Tutor's open book, Thalia's silver sword slash, Elvish Reclaimer's green wisps and land swap, Ursine Monstrosity's red claw slashes and Hexdrinker's snake eyes.
- Canadian Highlander card looks, part eight: Hogaak rises as a towering heap of bones from the graveyard, Time Vault's hourglass turns over for the extra turn, Brain Freeze freezes the target's library and portrait, Beseech the Mirror's violet mirror, Archmage's Charm's sapphire medallion, Nadu's teal and Malcolm's pale gold wings, Sentinel of the Nameless City's jade glaive and map, Hullbreacher's wave and Six's ring of vines in autumn leaves.
- Canadian Highlander card looks, part nine: Lion Sash's golden lion head, Sowing Mycospawn's fungus caps, Grafdigger's Cage closing over every graveyard, Ensnaring Bridge's gnarled stone arch, Questing Beast's claw slashes, Mai's crossing blades, Bloated Contaminator's poison, Reshape's liquid silver, and Pyrokinesis burning its targets with Fury's fire whips.
- Canadian Highlander card looks, part ten (the last): Bring to Light's floating cathedral, Wargate's lightning portal growing with X, Tersa Lightshatter calling violet lightning onto her graveyard, Mawloc tearing bite chunks out of the card it fights, Seasoned Pyromancer in a ring of fire, Witherbloom Command, Undermountain Adventurer's lantern, Stalactite Stalker, City of Solitude and Hawkeye's trick arrows.
- Commander card looks: For the Common Good's whirl of leaves, Helm of Awakening's clockwork helm, Time Warp's great hourglass turning over, Crystal Skull in its silver rings, Kozilek's black sigil, Emeria Shepherd's wings and halo, Archangel of Tithes' tithe coins, Varragoth's armour spikes, Singularity Rupture's black shockwave turning creatures to mist, and Dragonfire Blade's blue flame.
- Commander card looks: Hellkite Charger's fire wings, Semblance Anvil's crystal anvil, Serra's Emissary's crown of light, Aetheric Amplifier's aether machine, Kederekt Parasite's sting, Grand Arbiter Augustin IV's lamp, Maha's night wings and black feathers, Eladamri's living arch, Starwinder's nebula, and Ancient Gold Dragon's golden wings.
- Commander card looks: Liesa's dark wings and falling feathers, Klauth's mana of every colour, Scourge of Fleets' kraken and wave, Final Showdown's noon sun and revolver shots through every creature, Sphinx of the Second Sun's second sun, Bugenhagen's planet, Master Transmuter's orbit rings, Pact of the Serpent's serpent ring, Manabarbs' barbed green flames, and Royal Assassin's dagger.
- Card names and tags: the small light nicks in the letters (v, M, h, k) are gone.
- Mass removal: cards with their own destruction look (an overloaded Vandalblast's meteors, Terastodon, Decimate) keep it however many cards they hit; every other mass removal now gets the destruction nova in its own colour instead of the old wave sliding across the table.
- Roxanne, Starfall Savant: her Meteorites fall out of the sky as violet-black rocks with a rainbow sheen and crash into place; their 2 damage is a shard of the rock streaking to the target. Oji, the Exquisite Blade has a commander cut-out.

## Version 2026.12.12.0115 · December 12, 2026
### Changes
- Big mana costs (Settings → Display, off by default): your hand, ghost hand and commander show the cost to pay now, big and sharp above the card
- Usable bars sorted: your lands in their own group (open mana at a glance), the opponents' usables split per player over their panels, in the attack view too
- Block view: your blocks and the "use abilities, then Done" step without jumping; usables framed gold while you block; the normal overview and damage on the table afterwards
- Repeat a loop: the loop button records, a second click stops and asks how many times to repeat it
- A protected player shows it on their portrait while it lasts (The One Ring and the like)
- An exiled card you may cast for more shows what it costs now (Elite Spellbinder)
- Autopay uses filter lands and Signets, planning them so no mana is stranded
- Settings: "Bot strength" on the Gameplay tab (Easy / Normal / Hard / Very hard)
- Pick windows: picks in a row keep the step before in view (Birthing Ritual, Scapeshift, Stonehewer Giant), cards going on top or under your library are numbered in order, an opponent's card asking you says whose it is (Rhystic Study), the button counts what is marked ("Confirm 3 cards")
- Library search: the cards in one hand row; card windows open without a stutter
- Keyword counters sit on the keyword's own icon
- Stack: items combined only from 20 on the stack; the first 20 keep their looks
- Table cards' names in a slimmer label; sharper mana symbols everywhere
- New card looks and fixes: Lotus Petal, reanimation slams down from the middle, wipes for a single creature too, fight deaths, Captain N'ghathrod's steal, Counterbalance
- Default for new players: the hand tucked along the bottom, the Vollkorn font
- Cube drafts show a loading screen while the cube is fetched
### Fixes
- Delve, convoke and improvise pay again
- A spell's lone legal target is picked for you again (counterspells, removal)
- Lively Dirge returns both marked creatures, no second window
- Bloodghast and other cards coming back from the graveyard no longer show a second copy
- The divide-damage window has its Back button again
- Decks made or edited offline or while logged out are no longer lost at the next login
- Logging out and in on the same window works again; a lost connection outside games (drafts, deck building) reconnects
- A game you left no longer sends its moves into your next game or counts as a loss
- A land's mana glow only when its mana can really be paid (Survivors' Encampment)
- Card looks stop when you leave a game
- Server: safer against huge deck lists and wrong-password lockouts of someone else's account

## Version 2026.12.11.1246 · December 11, 2026
### Changes
- Downloads much faster, above all far away: the game's files now come from our fast server instead of the home line, over several connections at once (big files in pieces)
- Long trigger chains (Storm Herd, life-gain loops) speed up step by step: the first triggers at the normal pace, then faster, from 20 on the stack a quick chain with a ×N counter on the grouped stack
- A trigger you passed once in a chain passes on its own after that (Exemplar of Light on each life gained)
- Questions that ask and then pick come in one window (a hand per graveyard; Emperor of Bones' exiled cards under it); "you may sacrifice / return a land ..." questions show your permanents to pick right in the window
- The card just picked shows big next to the question that follows about it
- Answer-by-picking windows: Confirm and Decline instead of Yes and No; Compulsive Research's button says what it discards
- Piles: drag cards like in your hand, both piles the same size, a gold line between them
- Divide window cleaned up: the answer centered under the targets, "2 left to assign" / "All 5 assigned"
- Ghost hand: a card castable from your graveyard shows what that costs (flashback, escape, unearth ...)
- Refused blocks wiggle three quick times
- Block view: no box behind Unblocked
### Fixes
- Token pictures are fetched once per game, not again on the table after the loading screen
- Divided damage of spells like Arc Lightning is given out at once again
- Improvised Act's "may discard" no longer shows every card dimmed and unclickable
- Eternal Witness: no zoom view behind its pick window, no second zoom when it resolves
- The stack window no longer flickers when another trigger of the same kind comes on top
- Question windows no longer repeat the card's name on a second line
- Download page: a code with a hidden extra character works again, and the page says what went wrong when a download fails

## Version 2026.12.09.1820 · December 9, 2026
### Fixes
- Browser version: the commanders' cut-outs load with everything else on the loading screen

## Version 2026.12.09.1808 · December 9, 2026
### Fixes
- Browser version: sharp on screens with 150% scaling (a 4K screen): the picture was stretched by a fraction of a pixel, small text looked soft
- Tokens shown like cards (the Otter) find their picture instead of two "not found" errors

## Version 2026.12.09.1636 · December 9, 2026
### Fixes
- Browser version: a commander that shows up on the table later gets its cut-out in time too (Saheeli's came only after her entrance)

## Version 2026.12.09.1616 · December 9, 2026
### Changes
- More Commander card looks: Approach of the Second Sun turns the table orange as a glow rises behind Nicol Bolas' horns, Archon of Cruelty spreads black angel wings over violet mist, Demonic Consultation's chalice burns along its whole rim, plus Padeem, Promise of Loyalty, Grim Hireling, Cyberdrive Awakener, Metallic Mimic, Pull from Tomorrow and Alhammarret's Archive
### Fixes
- Browser version: commanders enter with their cut-outs again (their packs were never asked for: the game's card list came before the commanders were in the command zone)
- Browser version: a pack that didn't mount is tried once more before the game starts

## Version 2026.12.09.1543 · December 9, 2026
### Fixes
- Browser version: a commander cut-out (or effect art) download that hangs is given up after a minute and tried again, instead of blocking the cut-outs behind it for the whole game
- No more "invalid UID" warnings when the dice load

## Version 2026.12.09.1524 · December 9, 2026
### Fixes
- The scry window no longer fills the log with drawing errors from the second scry of a game on
- Browser version: a commander's cut-out (or a card effect's art) whose download fails is fetched again, so it no longer falls back to the card art for the whole game
- Browser version: a card picture our server doesn't have yet no longer shows as a red "not found" error in the browser console

## Version 2026.12.09.1501 · December 9, 2026
### Changes
- Eternal Witness and other "you may return target ..." triggers of yours ask once: the target window has a "Don't return" button, no second yes/no window afterwards

### Fixes
- Shorter pauses at turn starts, entries and triggers, most of all late in a game: the table no longer redraws cards that didn't change, and skips updates that are already out of date
- Browser version: card pictures keep coming from our server after a few slow answers, instead of switching to Scryfall for the rest of the session
- Browser version: a broken download of a commander cut-out is fetched again instead of leaving the commander without one

## Version 2026.12.09.1352 · December 9, 2026
### Fixes
- Browser version: a card picture our server doesn't have yet is looked for there only once, so the browser console no longer fills up with "not found" messages
- Browser version: no "Parse JSON failed" error at startup

## Version 2026.12.09.1305 · December 9, 2026
### Changes
- Card pictures now come from our own server: every card in Standard quality, and High quality for the cards in saved decks and the three newest Limited sets. A picture we don't have yet still loads straight from Scryfall, and our server keeps a copy for the next player

## Version 2026.12.09.1227 · December 9, 2026
### Changes
- The loading bar also counts the browser version's card effects while they download, so it no longer stands still

### Fixes
- Browser version: commander cut-outs, card effects and their sounds are back, and the card list loads again, so card pictures no longer go missing
- Browser version: a card effect whose picture couldn't be loaded no longer crashes the game
- Cards bounced back to your hand (Aetherize) show up in your hand again
- Cards changing zones no longer leave parts of their effects behind

## Version 2026.12.09.1109 · December 9, 2026
### Changes
- Maximusaurus: a custom card picture (a pouncing raptor, red-green, in a real Ixalan frame); a picture only, not playable yet.
- Thumpcrown: a custom card picture (a Pachycephalosaurus smashing a temple gate, green, in a real Ixalan-world frame); a picture only, not playable yet.
- The first time you start the game, a small note at the top of the main menu explains that the card list and pictures (set art, avatars, sleeves) are still loading in the background, so some places stay empty for a moment. Close it with its ✕; later starts don't need it

### Fixes
- The loading screen no longer sits at 99 % waiting for the last few pictures: once everything else is ready, the game starts after a few seconds and those pictures finish loading at the table
- Token pictures load much faster: the game now knows every token's picture instead of searching Scryfall for each one

## Version 2026.12.09.1012 · December 9, 2026
### New
- Settings → Display → Image quality: High (sharpest card pictures) or Standard (much smaller downloads, so a first game loads faster). The browser version starts on Standard, the Windows client on High; a picture you already have in High is never downloaded again
- Mana symbols and set icons now come with the game, so the deck builder's color and set filters show them right away

### Changes
- The loading screen says what it is loading right now (card list, card pictures, the game's card effects) and counts each step; it explains that card pictures are downloaded only the first time, so later games start much faster. There is no Continue button any more: the game starts once everything is ready
- Browser version: game boards load only when your theme or the game needs them, so the page itself starts with much less to download

### Fixes
- Browser version: no more freezes at the start of a game, in the menus or in the sound; the first dice roll no longer stalls the table
- Browser version: card pictures are kept by your browser between visits instead of slowing every start
- Warhammer 40,000 Commander deck cards with a star in their collector number (the surge foils) now show their pictures

## Version 2026.12.09.0104 · December 9, 2026
### New
- More Commander card looks: Avacyn, Angel of Hope spreads great angel wings and rings three golden shockwaves over the whole battlefield, Torment of Hailfire rains violet hail that grows with X, Flare of Fortitude flings a white crescent with vapor trails into the middle of the table, Idyllic Tutor's white dove flies over the battlefield to your hand, Hammer of Nazahn comes down head first, Chimil's sun relic bursts open, Purphoros flings burning forge fragments at your opponents, Chain Reaction leaps lightning from creature to creature, plus Imp's Mischief and Reflections of Littjara
- More Commander card looks: Aurelia, the Warleader unfolds burning angel wings behind her flaming sword, Bloodletter of Aclazotz beats great demon bat wings and swings its spiked flail, Xorn's molten rock cracks open in a burst of coins and gems, Nature's Rhythm swirls green over your library with leaves spiralling round its harmonize waves, Bloodchief Ascension drains your opponents in streams of blood, Rite of Replication slides mirror copies out of its target, plus Drannith Magistrate, Ranger-Captain of Eos and Ripples of Potential
- Things thrown from cards (fragments, embers, wisps) are bigger, so you can follow them across the table

### Changes
- The loading screen now also loads the game's card looks, so the first spells and lands of a game play smoothly instead of freezing the table for a moment
- Drafting: the card you chose glows softly with a gold halo, so you can see your pick at a glance
- Deck builder: Suggest is back in the top row beside Deck Info, and the legality line wraps onto a second line so "Legal in Commander" reads in full

### Fixes
- Reconnecting to a running game keeps your seat, even while the server still thinks your old connection is there (already live since the Dec 9 night server update)
- A land played from exile (Ensign Chekov) no longer stays oversized on the table

## Version 2026.12.08.1944 · December 8, 2026
### New
- More Commander card looks: Ghalta stamps two huge footprints onto the table and shakes it, Wheel of Fortune spins a painted wheel in the middle of the table, Sheoldred, the Apocalypse rises with her crimson horned crown and drains each opponent who draws, Necropotence's great skull looms before a teal swirl, Overwhelming Stampede rolls a cloud of dust across your side, Emry rises among glowing lotuses with her sword of light in the depths, Maskwood Nexus spreads glowing roots, plus Sram, Ignoble Hierarch and Realmwalker
- Sagas and Classes now open on their own world's carrier: a hanging scroll for Kamigawa, a runestone for Kaldheim, a stele for Theros, a folio for Middle-earth, a Phyrexian plate, an Eldraine storybook, a summoning crystal, Bloomburrow birch bark and Dominaria's old parchment, each with its own lettering, painted chapter frame and colour charms in the card's colours. They open to the right of the card, and mana costs show as mana symbols (a Class level's cost right under its level)
- More Commander card looks: Relentless Dead bursts through a burning stained-glass window, The Scarab God spreads its lapis wings before its horned sceptre, Headless Rider brings a purple night full of floating heads, Tomb Tyrant's rusted crown glows in a teal graveyard mist, Mikaeus raises the unhallowed crozier, Tempt with Discovery sweeps a dawn light and autumn leaves over everyone's lands, plus Lord of the Undead and Ravenous Rotbelly
- More Commander card looks: Endless Ranks of the Dead lights a wide stained-glass window with the dead shambling past behind its glass, Necromantic Selection darkens the table and reaches an arm out of every dying creature, Geralf, the Fleshwright's lightning rod is struck by violet lightning, Necroduality's glowing needles stitch together, Zul Ashur's lich staff burns violet, Wilhelt's cleaver chops in a cold blue mist, Grimgrin's great hook swings onto its victim, plus Open the Graves, Liliana's Mastery and Laboratory Drudge
- More Commander card looks: Army of the Damned raises thirteen rotting arms out of the earth, Zombie Apocalypse bursts the dead up all over your side of the table, Gisa's spade and real flapping crows rise over the Gisas and Champion of the Perished, Geralf's galvanic coil crackles with a live plasma beam, Death Baron's horned helm flares green over your other Zombies, Midnight Reaper's scythe hangs before a black night and a pale moon, plus Gisa and Geralf and Cemetery Reaper
- More Commander card looks: Thousand-Year Storm rolls a violet storm over the table with forked lightning, Mizzix's Mastery overloaded unleashes a lightning storm and a fountain of spells, Jaya's Immolating Inferno raises a roaring column of fire, Past in Flames sets the table edge and your graveyard ablaze (and your flashback spells flash with fire), Burn from Within burns its victim to a crisp, Banefire roars a cone of hellfire, Stroke of Genius and Mind Spring send cards flying, Reiterate strikes twice in gold, Aria of Flame spins a spiral of fire. Flames now rise softly out of cards instead of starting on a hard line

### Changes
- Paying a cost that moves or removes counters (Moxite Refinery and the like) is one window now: pick the card, its counter type and how many, instead of five questions in a row
- When a card on the table asks you to choose (Springleaf Drum tapping a creature, Gene Pollinator), the asking card stands apart on the left instead of in the row of choices
- A Class level's mana cost sits right under its level number
- Bots play a few spots better: they no longer agree to pay a tax like Spell Pierce's or Mana Leak's when they can't cover it, hold a counterspell only when its colours can actually be paid and something it can hit is likely to come, count a warped spell as the card it becomes, count pump tricks and pumps waiting in exile in a race, see creature lands as blockers, remember the cards they put on top or at the bottom of their library, and find lethal through a draw spell

### Fixes
- Divided damage (Dragonlord Atarka and the like): the last target is no longer picked for you after you chose the others; you press Done yourself (already in the Dec 6 evening client)
- Star Trek cards no longer show Japanese or German preview pictures (already in the Dec 6 evening client)
- After you keep your hand, "Waiting for other players to decide on a mulligan" shows over the table (already in the Dec 6 evening client)
- A single creature blocking a menace creature is refused with a wiggle and a roar; ward shows its toll once, without the reminder text's cost a second time (already in the Dec 6 evening client)

## Version 2026.12.08.1210 · December 8, 2026
### New
- More Commander card looks: Mindswipe slashes a crescent of fire across the spell with a bang and sets it burning, Magmaquake rains small fiery meteors and bursts fire up under every creature on the ground, Increasing Vengeance spins a fire vortex that splits in two, Thryx brings a storm cloud down full of lightning, God-Eternal Kefnet spreads lapis blade wings in a storm, Mizzix's brass lens crackles with violet lightning, plus Birgi, Docent of Perfection, Jori En and Commune with Lava
- More Commander card looks: Advent of the Wurm and Armada Wurm shake the table harder and harder until the ground cracks open and wurm heads crash up out of the crater, Entreat the Angels opens a pair of wings for each angel with light pouring out of them, March of the Multitudes grows two trees and a figure of light for each X, Voice of Resurgence splits the table green and gold, Mycoloth devours with yellow vines, the Enterprise-E fires a photon torpedo whose shock wave blows up every tapped creature, Excelsior and Defiant fire their phasers, and Knight-Captain of Eos, Luminarch Ascension, Second Harvest and Sigarda get their own looks
- More Commander card looks: Coat of Arms slams its skull banner down into the table, Evacuation sweeps blue smoke over the table and draws every creature back to its owner's hand, Bastion Protector raises a radiant shield, Eldrazi Monument floats its glowing hedron, From Beyond curls violet tentacles out of its card, Knight of the Reliquary raises arches of light, and Assemble the Legion, Rhys the Redeemed, Cryptolith Rite and Mobilization get their own looks
- More Commander card looks: Descend upon the Sinful drives a glaive down before the moon and draws every creature up into columns of light, Misdirection wrenches a jagged red plasma beam off a bubble round its masks, Platinum Angel rolls silver shockwaves to its controller, Profound Journey flutters a red sash in a blizzard, Akroma's Vengeance bursts open violet wings of light, Render Silent stamps its palm seal over the countered spell, and Saheeli's Artistry, Blatant Thievery, Thought Reflection and Staff of Nin get their own looks
- More Commander card looks: Plague Wind sweeps a black wind full of flies across the table and every opposing creature crumbles into dust, Sphinx's Revelation's sphinx hovers in the middle as four light beams shoot out like a star and slowly turn, Ugin's jade spirit swells over the table for Ugin's Insight, True Conviction raises a golden warrior, Palace Siege brings a dragon and an arrow volley, Narset whirls red petals round her staff, and Sunscorch Regent, Kambal, Elenda's Hierophant and Underworld Breach get their own looks

### Changes
- Planechase: the plane sits beside the turn strip with its art, a planeswalker symbol to roll the die, and a window to confirm or cancel
- Starting a table puts up the loading screen at once, so you see the start worked
- Mana lines: floating mana flows from your mana pool, and mana paid with nothing on the stack (a Spell Pierce tax) goes into the card it pays for, not your portrait
- First strike and reach badges no longer grow in combat; the hexproof hover shows red only on opponents' cards

## Version 2026.12.06.2000 · December 6, 2026
### New
- More Commander card looks: Deadly Tempest tears a thin black crack in reality across the table, a storm wind blasts out of it to every side and every creature crumbles into black dust; Rout drives spears and arrows into every creature; Ant Queen looms up in amber light with ants scurrying out, Karlov's ghost patriarch sits before a golden rose window, the Obzedat ghost council rises in cold mist, Athreos stands in a starry dusk with his crook, Illusionist's Bracers crackle with blue lightning, Profane Command raises a dragon skull in a turning rune circle, and Ayli and the Pontiff of Blight get their own entrances. Also fixed: a rare client crash while card pictures were being sharpened
- More Commander card looks: Mystic Snake appears beside the spell it counters in green-blue smoke and bites it, the Sun's Zeniths raise a sun in their colour and tint the whole table, Thassa rolls in a sea wave with her bident, Edric sends out white doves, Feed the Pack calls black wolves out of the fog, and more.w
- More Commander card looks: Kalonian Hydra grows more heads out of its card each time its counters double, Cold-Eyed Selkie's blank white eyes surface in dark water among swaying reeds, Cephalid Constable's tentacles wriggle from its card, Wild Beastmaster calls a roaring bear and a great elk, Prime Speaker Zegana raises a coral trident, and more.
- More Commander card looks: the Balrog of Moria rises as a flame demon trailing black smoke in the wind, both Saurons plunge the table into darkness under a burning helm with Black Speech circling it, Courageous Resolve shines a beam of light on its target, Great Goblin raises a crooked crown, and more.
- More Commander card looks: the Extinguisher Battleship glides over the table firing a broadside of bursting shells, Vexing Puzzlebox floats up as a golden puzzle box, Lux Artillery turns golden armillary rings before blasting each opponent, Gríma holds up a black seeing-orb, Inspirit drops out of warp, and more.
- More Commander card looks: the Witch-king of Angmar sweeps over the table as a winged rider of shadow trailing black smoke, Lyra Dawnbringer spreads burning wings, Master of Etherium arcs blue lightning to your artifacts, Wake the Past lifts artifacts out of the graveyard in golden light, and more.
- More Commander card looks: Vindicate blows its target apart in a huge fireball, City on Fire sets a whole city burning behind the card, Saruman's staff flashes white, the Deepglow Skate hovers in a patch of deep sea, Goblin Dark-Dwellers stand inside a lava cave, and more.

### Changes
- Invite codes: everyone now has their own personal invite code from the host. It signs you up, opens the download on the website and the browser version

## Version 2026.12.04.1902 · December 4, 2026
### New
- Deck builder: draw a box with the mouse to select several cards (they light up while you draw), or Shift+click them; drag them all at once as one stack. A dragged card leaves its pile while you drag it.
- Deck builder: separate size sliders for the search results and the deck; the header fits in two rows.
- Lands glow in the colours they can make right now, with a soft fog rim; mana streams flow out of them when you pay.
- Questions and what follows them share one window: the asking card and its rules text on the left, the cards to pick right there. A click marks a card, Confirm or a double-click takes it; picked cards glow gold.
- Your graveyard cards you may cast (flashback and the like) and the opponent's exiled cards they may play show as a second hand beside the hand.
- Paid costs are marked on the stack: kicker, overload, alternate costs.
- Counterspells shatter like glass.
- Mouse cursor choice moved to Settings -> Display.

### Changes
- Many keyword mechanics have their own look now: dash, warp, blitz, unearth, retrace, jump-start, foretell (an aurora), adventure (a storybook), disturb, encore, aftermath, dredge, day/night, bestow, split second, evoke, impending, escape, cipher, spree, replicate, prototype, entwine, exert, station, meld, morph, cumulative upkeep, imprint, level up, speed, echo, exhaust, hideaway, the city's blessing, soulbond, companion, channel, convert, living metal, sneak, ravenous, eminence, power-up, boast, behold, champion, emerge, mayhem, blight, time travel, landwalk, affinity, delirium, domain, converge, ferocious, enrage, modular, bolster, corrupted, battalion, coven, renown, bargain, support, revolt, sunburst, alliance, fabricate, rampage, riot, melee, detain, outlast, bloodrush, lieutenant, council's votes and more.
- Lifelink, mana and painland lines never hold up the game any more.
- Effects and windows in quick succession wait for each other: no zooming in and out, no cards snapping back before they vanish.
- Quick Play: the chosen match length glows.
- Limited bots draft more creatures; six more old sets have Limited grades: Zendikar, Worldwake, Rise of the Eldrazi, M11, Scars of Mirrodin, Mirrodin Besieged.
- The weekly Standard, Pioneer and Modern decks refresh again, with more decks per format.

### Fixes
- The mulligan window comes back for a second mulligan.
- A fetch land's sacrifice plays once, not twice.
- Dying cards no longer reappear on the battlefield for a moment.
- A hand card grabbed right after playing a land follows the pointer.
- Discarding several cards: no pause after the first one.
- Counters stay right above the power/toughness.
- The replay controls fit on the screen.
- The first land drop of a game no longer lags.

## Version 2026.12.02.2249 · December 2, 2026
### New
- House rules: start the game at 30, 40 or 50 life (when you create a table).
- Dauthi Voidwalker: the exiled cards with void counters now show under it, so you can see what it can play.
- The login screen has an Exit button, also when the server can't be reached.

### Changes
- More Commander card looks for wall decks: Zero Point Ballad opens a singularity that swallows creatures, stone ramparts rise for every wall token, the Trees of Redemption and Perdition swirl their leaves when they swap life totals, and more.
- More Commander card looks for white token decks: Divine Visitation spreads angel wings over every token, Finale of Glory marches golden warriors across the table, Dollmaker's Shop's porcelain doll looms, Teysa's rose window glows, and more.
- More Commander card looks for white token decks: Adeline's lances rise in the moonlight, Guardian of Faith's ghost knight shields your creatures, Moogles' Valor rains red pompoms, Selfless Spirit turns arrows away, and more.
- More Commander card looks for white decks: the Horn of Valhalla sends golden spirit warriors charging, the Horn of Gondor sounds for each soldier, Overlord of the Mistmoors rolls in a mist full of insects, Elektra's sai strike, and more.
- More Commander card looks for ninjas and blue decks: Thassa rises out of a breaking sea, Grazilaxx's tentacles writhe round it, Yuriko's shadow tiger leaps over the table, Satoru's neon spirits circle him, and more.
- More Commander card looks: Breach the Multiverse tears a pink rift into a darkening table, Flare of Denial swallows the spell in a towering water vortex, Chthonian Nightmare's orange eyes open in the dark, Ertai's name appears in Phyrexian script, and more.
- More Commander card looks for black decks: Dregs of Sorrow's tendrils drag each creature down into a pool of black muck, Junji coils in drifting cherry blossoms, Ebondeath spreads bone wings, Dark Confidant whispers your next card up at the price of blood, and more.
- More Commander card looks: Massacre Girl's knives cut every creature dying in her massacre apart, bloodier with each one; Throne of Eldraine rises before golden sunbeams and the five courts' banners; No Mercy's clockwork horror bites down on attackers; Garland's golden gauntlet seizes creatures, and more.
- More Commander card looks for treasure hunters: Blood Money buries every creature under a storm of gold coins, Locke throws open a glowing treasure chest, Edea sweeps a black feather veil over the creature she steals, Flash Photography's copy develops out of a camera flash, and more.
- More Commander card looks for thieves and turncoats: Xanathar's eye tyrant grins and stares down an opponent, Thief of Sanity spreads dark wings, Stolen Strategy's orbs whirl the cards over, Inevitable Betrayal's creature steps out of a mirror, Tempted by the Oriq masks the creatures it takes, and more.
- The burning eyes of Lidless Gaze and The One Ring are now a real firestorm: wild flames torn off the stone, wavy smoke streaks drifting in the wind, the eye always clear in the middle.
- More Commander card looks: Lidless Gaze opens a burning eye over the table, Klaw's stolen cards fly to him in violet sound, Hobgoblin Bandit Lord pelts its target with stones, Goblin Chieftain sets its goblins glowing, and Krenko, Tin Street Kingpin brings his goblins out of a gold hoard.
- More Commander card looks: Intruder Alarm sends a cold blue pulse over every creature, Tithe rolls green hills over the table, Pashalik Mons flings embers for every fallen goblin, Ib Halfheart blows up blockers, and Dropkick Bomber straps kite wings on its goblins.
- More Commander card looks: Stinging Vitriol lashes the opponent with a pink bolt, Grave Venerations drains life in thin streams of peony petals, Jaheira's Respite raises a green spirit over the table, Galadriel's Dismissal sweeps creatures away in a storm of light, and Thranduil's Company flashes elven blades for its landfall counters.
- More Commander card looks: The Echoverse Fulcrum's board wipe breaks into a crystal nova that shatters every creature, Threefold Thunderhulk raises a golden colossus, Kappa Cannoneer flashes its pink cannon with every counter, Lich's Relic rakes its victims with a black claw, and Druid of Purification burns artifacts away in green fire.
- More Commander card looks for goblins, pirates and thieves: Siege-Gang Commander fires goblins on rockets, Brash Taunter throws the damage back as a red bolt, Explosive Singularity drops a fire vortex on its target, Admiral Beckett Brass hauls stolen permanents in on ropes, and Robber of the Rich has a gloved hand snatch a coin purse for every card it steals.
- More Commander card looks for goblins and friends: Krenko's mob pours out of the dust, Kiki-Jiki's copies step out of mirror shards, Goblin King crowns his court, Siege-Gang Lieutenant lobs lit bombs, Skirk Fire Marshal's blast rolls a wave of fire over the table, Isengard Unleashed raises a war furnace, and Fiery Emancipation opens a cavern of lava.
- More Commander card looks: Forsaken Monument raises a monolith, Draconic Visitor spreads red wings over each new Dragon, Ozolith grows a crystal spire, Elrond heals in green light, Cindervines' lava vines spit embers, Kindred Judgment unfolds wings of blossoms before its wave, and Runic Armasaur's runes flash whenever it draws.
- More Commander card looks: Lathliss spreads crimson wings and her Dragons burst out of fire, Miirym's copies open ghostly green wings, Sarkhan whirls in a fire storm, Dragon's Hoard glitters with gold, Ultron's cables scan each copy, Outpost Siege blazes, Klauth's Will breathes fire across the table, and the Technodrome rises as a steel fortress.
- More Commander card looks: The Ur-Dragon's shadow and its brood sweep over the table, Dracogenesis spins a vortex of dragons, Crux of Fate rolls a black wave over the table, Call the Spirit Dragons blooms in five colors, Lurking Predators' eyes open in the dark, Ruric Thar smashes whoever casts a noncreature spell, Dawnsire fires a solar beam, and Urabrask's Forge blazes up a new Horror each combat.
- More Commander card looks: World Breaker, Angel of the Dire Hour, Vorinclex, Monstrous Raider, Regal Force, Steel Overseer, Black Sun's Zenith raises a black sun, All Is Dust turns every sacrificed card to dust, Leyline Tyrant, Arcbond's lightning jumps to everything; the Theros gods now draw their own figure in the stars (only Theros gods get the star sign).
- More Commander card looks: Scourge of the Throne breathes a jet of dragon fire, See the Unwritten raises a living mountain out of the clouds, Vaultborn Tyrant cracks the table open with lava, Dragonlord Atarka sweeps over the whole table and rains fireballs, Elder Gargaroth roars in leaves, Angel of Serenity pulls creatures away on crimson ribbons, Skysovereign sails in and fires aether bolts, Endbringer gathers black shards, and more.
- More Commander card looks: Regal Behemoth raises a golden crown, Decimator of the Provinces charges in as a thorned boar, Gruul Ragebeast claws whatever it fights, Vorinclex erupts in phyrexian spines, Hammer of Purphoros swings down onto each new Golem, Mayael the Anima blooms in lilies, Birthing Pod's tendrils turn one creature into the next, and Baneslayer Angel spreads her wings; Nylea and Iroas now draw their own figure in the stars when they enter.
- More Commander card looks: Bolg's Company charges in with a goblin horde, The Great Goblin raises a bone throne and hurls skulls, Galadriel unfolds a veil of golden light, Displacer Kitten blinks permanents away in shadow, The Soul Stone swirls with deep space, Captivating Vampire takes creatures in crimson mist, Sorin strikes with blood, Kuja calls his black mages and bursts into a flare star, Worldspine Wurm bursts out of the table, and Genesis Wave drops a beam of light that booms a green wave across the table before everything it brings sprouts.
- More Commander card looks: Mondrak, Glory Dominus raises a porcelain cathedral, Grave Endeavor rolls two real ten-sided dice, Tempt with Vengeance sweeps a field of flames across the table, Sephiroth rains black feathers and spreads a dark wing, Ink-Eyes drags creatures out of the graveyard on a chain, Well of Lost Dreams shines a green beam, Gyruda lashes its tentacles out of a wave, Spiked Corridor and Burn Down the House set loose their devils, and Hellrider's riders throw fireballs at the defending player.
- More Commander card looks: Chromatic Lantern lights its owl lantern in five colors, Stadium Headliner bursts into confetti, Goblin Rabblemaster and Legion Warboss send their goblins charging, Winnowing sweeps a wind of seeds across the table, Collective Inferno raises a pillar of fire, Super Shredder bristles with blades, Grim Tutor calls a hooded figure, Orcish Bowmasters loose their arrows and Ugin burns with ghostfire and wipes the table with a colorless wave.
- Star Trek card looks: Genesis Device bursts a genesis wave, Captain Benjamin Sisko calls his Officers out of columns of light, Year of Hell cracks a burning clock each chapter, Troubling Tribbles tumble onto the table, The Caretaker wraps himself in a violet energy bubble, Lwaxana Troi sparkles, Deanna Troi spreads calm ripples, Subcommander T'Pol scans and stuns, Lieutenant Commander Data gathers golden data and the Pah-Wraith rises as a towering spirit of fire.
- More card looks for popular Standard cards: Spider-Sense catches what it counters in a web, Sunset Saboteur rises before an eclipse, Lunar Convocation sends bats under a dusk moon, Moseo spreads its bone wings, Enlightened Confidant raises a stone face in golden light, Engineered Explosives lights a gem per color and blasts a ring of fire, Esper Origins swirls up a water spirit, Dark Matter Manipulator juggles hex sigils, Kaito throws his stars and Superior Spider-Man pulls a card out of the graveyard on a red web.
- Star Trek card looks: the U.S.S. Discovery jumps out of its spore tunnel, Live Long and Prosper raises a hand of light before a galaxy, plus Worf, Gowron, Mirror Universe Intrusion, Brazen Bluff, Captain Pike, Elim Garak, Dr. McCoy and Kira Nerys; every starship enters out of its own patch of space (a nebula, a wormhole, a planet's rim, warp streaks).
- More card looks for popular Standard cards: Riverchurn Monument, Colorstorm Stallion, Pompous Battlemage, Three Steps Ahead, Sphinx of False Conclusions, Solitary Cell, Bilbo's Gambit, Karn, Argent Defender, Mockingbird and Aang, Swift Savior get their own looks; card draws from these effects now rise from the middle of the table.
- More card looks for popular Standard cards: Sapling Nursery grows a treefolk among saplings, Carnivorous Cultivator snaps flytraps, Biotech Specialist fires green bio-bolts, Obsessive Pursuit swings up a spyglass, The Ooze spills glowing ooze and Mutagen canisters, Unholy Annex kindles a ritual circle and raises a smoke demon, Essence Channeler spreads mist bat wings, Case of the Uneaten Feast sets its feast table, Chandra, Spark Hunter races out a hover-bike, Guiding Hydra grows more eyed necks the bigger its X.
- More card looks for popular Standard cards: Earthbender Ascension raises an earth badger-mole and boulders, Sage of the Skies whirls fire glyphs, Mightform Harmonizer winds golden vine rings, The Sackville-Bagginses stuff their sack with stolen loot, Slickshot Show-Off fires a red-hot shot and gets a wanted poster when plotted, Liliana the Faultless raises an arc of light, Cecil churns a dark whirlpool and turns to holy light, Winternight Stories sends a mist dragon over your hand, Jace's Machinations shows a face of light and shards of thought, Beza blooms in sunflowers.

### Fixes
- You could sometimes not play a land in your first main phase: clicking a card is no longer blocked by an outdated list of what you can play.
- Chrome Mox (and other imprint cards from your hand) no longer opens an empty card window: it shows only the cards in your hand.
- The reason why you can't cast a card no longer pops up over your hand; it shows in the big card view when you hover it.
- The "Permanents entering the battlefield" window shows only for cards coming out of a library (Lurking Predators and the like), no longer for reanimation or for a card you just picked yourself (a library search, a fetch land).

## Version 2026.11.26.2312 · November 26, 2026
### Changes
- New card looks for popular Standard cards: Strategic Betrayal stabs its target in the back, Torch the Tower winds fire streams round its target (more when bargained) and burns what it kills into exile, Rest in Peace sends birds and pale mist up from every graveyard, Vibrant Outburst splashes magenta and blue paint, Practiced Offense streams a golden scarf over your creatures, Quantum Riddler dives out of a galaxy swirl, Emeritus of Ideation rises in water rings and red silk.
- More card looks for popular Standard cards: Get Lost strikes with a white-gold beam and leaves map pages, Day of Black Sun eclipses the sun over the table, Deadly Cover-Up swallows the creatures in purple ink, Torpor Orb locks entering creatures in brass rings, The Theorist and Ral, Crackling Wit have looks for their abilities, Deceit rises out of a lotus lake, Jeskai Revelation opens a vortex of fire, water and wind that throws each of its effects.
- More card looks for popular Standard cards: Traumatic Critique whirls torn critique papers at its target, Avatar's Wrath blows the creatures away in a wind spiral, Maelstrom Pulse bursts a green dome on every copy, Wan Shi Tong sweeps in on a gust of owl feathers, Moonshadow rises in violet mist, Seasoned Cryomancer freezes the creatures it stuns, Overlord of the Balemurk rises from a dark hall with bony hands, Wistfulness rises out of the water among herons.
- More Canadian Highlander card looks: Barrowgoyf's bone dust, Pyrogoyf's molten spike, Murktide Regent's tide and water dragon, Phlage's sun-fire, Fable of the Mirror-Breaker's shattering mirror, Wrath of the Skies' lightning, Brazen Borrower's faerie swipe, Grist's insect swarm.
- Card looks for Canadian Highlander staples: Fury's fire whips, Mox Diamond's diamond, Opposition Agent's thieving hand, Uro rising from the earth, Endurance's vines, Oko's Elks, Solitude's slash of light, Subtlety's wave spirit.
- An opponent's Ponder, Preordain, tutors and other draw or card selection looks now play in the middle of the table, so everyone sees them fully.
- More card looks for popular Standard cards: Doorkeeper Thrull opens a doorway of light, Keen-Eyed Curator snatches cards from graveyards, Surrak stomps in through snow, Qarsi Revenant rises with cloak wings, Sunspine Lynx leaps in on fire, Amalia's lantern and crimson wave, Captain Marvel's photon comet, Gollum's cave and riddles.
- More card looks for popular Standard cards: Clarion Conqueror's dragon and its swirl of sound, Momo's little gust, Flashback's echo from the graveyard, Consult the Star Charts' star map, Haliya's rays of light, Avengers Disassembled's fiery shockwave, Ill-Timed Explosion's blast, Nova Hellkite's star-fire dive.
- More card looks for popular Standard cards: Vicious Rivalry strikes every doomed card with green lightning, Pinnacle Starcage cages the small cards in a golden sphere, Vraska turns her kill to stone, Sunderflock rolls a sea wave over the table, Professor Dellian Fel's abilities, Abhorrent Oculus opens its eye, The Legend of Roku burns into Avatar Roku and his dragon, Smaug throws fireballs full of gold.
- A countered spell's rune circle no longer leaves its words faintly on the table.
- Umezawa's Jitte has a new look: a full moon rises and the jitte swings, flinging drops off its tip.

## Version 2026.11.23.0000 · November 23, 2026
### Changes
- Fell the Mighty (and the other wave wipes: Supreme Verdict, Organic Extinction, Fumigate, Final Act, Martial Coup) no longer stutters: the wave froze the screen for about a second as it started; the creatures burning one after another no longer slow it down.
- Deck builder stacks (every grouping, the Curve split too): a long column no longer spills into a second column beside it. Its cards move closer together first (each card's title strip always shows); if it is still too tall, the stacks get a vertical scrollbar.
- Bot chat feels more like a conversation: bots now answer each other now and then (a greeting gets a "good luck" back, a missed land drop some sympathy, a win a "well played"), and they answer your chat too (hello, gg, thanks, a question). They have lines for the format you play (Standard, Modern, Draft, Sealed and more), no longer end lines with "lol", and table-talk lines ("why me?") only come while three or more players are still in the game.
- At tables with bots, the bots wait for your screen: when your game is still showing what happened before (bots playing against each other), they hold their next play until it has caught up (up to 6 seconds at a time). Effects no longer pile up, overlap or rush to catch up.
- Bots take a moment before letting your spells and abilities resolve (half a second to a second, a little longer when one of them has mana open), as a person would; they used to pass at once. Every play of a bot now gets its own thinking pause: a second spell or ability right after the first gets a short one instead of none.
- The format info window (the "i" in the deck builder and deck selection) is laid out anew: the format's key facts as chips at the top, the deck rules as bullet points, the brackets as numbered colored rows, the Power explained by what counts, card lists in columns (the card shows on hover) with a search over long lists, the legal sets with their names, newest first.
- Fetch lands (Polluted Delta, Prismatic Vista, Evolving Wilds ...) have their own look: the land crumbles into earth dust, wisps in the colors of the land types it can fetch run to its library leaving a trail of dust, and the land it finds comes back along the way, landing by its type (an Island in spray, a Swamp in mud, a Mountain in rock dust, a Forest in leaves, Plains in light). The life it costs is one drop of blood, no drain.
- Mossborn Hydra's heads show only for a moment (about 2.5 s) when it enters and after each landfall: the heads it has fade in, only new ones grow out; they wither away at once when it leaves the battlefield.
- Format info: the banned list shows the format's own bans (Standard: 13); the cards banned in every constructed format (conspiracies, dexterity, ante, acorn-stamped ...) are only counted below it, and only those the format's sets would allow (none in Standard, Pioneer or Modern).
- Starting a game goes straight to the loading screen: the table builds up behind it, not on screen first.
- The dice roll for the first turn shows the clean table, without the empty battlefield frames under the dice.
- Declaring attackers or blockers: the combat zoom stays while the game asks for the next creature or whom it attacks (it zoomed out and back in after each pick).
- Rejoining or reconnecting to a running game no longer plays the dice roll for who starts again.
- Conceding a Quick Play game goes back to the menu (not into that format's deck choice again); Play opens the lobby's start page; a double click on a format no longer picks a deck in the popup that opens under it.
- AI: protection tricks (instants and flash spells giving hexproof, indestructible or protection until end of turn, like Fae Flight) are kept for when removal comes at its creature, not cast for their side bonus.
- Decks screen: no My Decks / Precons tabs any more: the formats on top, and in each format My Decks is the first tab beside its precons (one search, color filter and sort for both).
- Deck lists sort by last edited, date added, name, format, colors, power level and salt level (My Decks); the precons by date, name, colors, power and salt.
- Deck lists: a search jumps to the first tab that has a matching deck (My Decks and Precons).
- Precons: reprinted decks with exactly the same cards are one tile, their sets shown together (Devour for Power: CMD/CM2).
- My Decks: tabs by origin under the search (Own decks, Imported, Precon copies, Drafts, Sealed), like the Precons' categories.
- My Decks: the Precons look: a tab per format (All first), search and color filters (right-click: without that color).
- Tournament decks: the top 8 decks of the last 10 Pro Tours, 5 World Championships and 10 Spotlight Series (195 decks, official lists); those not legal today under Past formats.
- Every 60-card precon has a picture now (the card it is named after, else its main card).
- Constructed decks: the tournament decks in tabs by event (World Championship, Pro Tour, Spotlight Series, Other), each with Current and Past formats.
- Tournament decks no longer legal (banned, rotated out) stay as past decks, with why, instead of disappearing.
- New format Past Formats: Standard, Pioneer, Modern, Legacy or Vintage as it was in a period you choose (its sets and its ban list), like the old drafts.
- Decks > Precons: no Limited, Draft, Sealed or Beejlander tabs any more (drafted decks have no precons).
- Deck choice and Precons tab: the chosen deck's plaque first, then its facts, then the episode title, theme and notes small and grey; the buttons stay in view, and many format tabs scroll instead of pushing the screen wider
- Power-Rank card quality: each card as a choice for this deck, out of 10: half its play rate, a quarter how much it does for its mana against cards of the same job (a land or a mana for 2 is full, an artifact a little less, Sol Ring above), a quarter its synergy with the commander; the breakdown lists the best 3 ramp, card draw, interaction and other cards; deck health in the deck builder with the usual targets (ramp 10-12, card draw 10-14, removal 10-12, board wipes 3-4)
- Power-Rank card draw: recursion counts too (Eternal Witness, Regrowth, Sun Titan; casting from the graveyard like Lurrus or Muldrotha a card a turn, lands from the graveyard half; a card bringing back only itself not), full marks at about 42
- Power-Rank: card draw on casting a kind of spell (Beast Whisperer) counts by how many of the deck's cards set it off; tutors used again and again (Momir Vig, Birthing Pod, Yisan) up to two and a half tutors, Momir Vig's blue half as card draw; the commander's own effects count more, as it is cast again and again (x2 at 1 mana down to x1.2 at 6), and it shows in the breakdown's lists
- Power-Rank engines from the whole deck: a payoff every creature sets off (Cathars' Crusade) with many creatures and token makers, and payoffs for a creature type (Coat of Arms, lords, Vanquisher's Banner, 'whenever an Elf enters' ...) from 16 creatures of the deck's main type (changelings too), small engines, middling from 25; spells of a kind that cost less (Herald's Horn, Dragonlord's Servant, Goblin Warchief) count as ramp by how many of the deck's cards are of that kind
- Power-Rank breakdown: the parts always in the same order, by their weight (card quality, interaction, combos & engines, ramp, speed, card draw, mana base)
- Deck choice and Precons tab: the chosen deck's bracket, Power-Rank and salt as a plaque (as in the deck builder), and its tile gets the bracket and Power-Rank as soon as they are worked out
- Decks screen, Precons tab: the decks' brackets and Power-Ranks on their tiles also when the server worked them out after you connected (the list is asked for again when the tab opens)
- Power-Rank mana base: lands tapped only on a condition count by how often (shock lands 15%, check and reveal lands 30%, slow and fast lands 40%, Battlebond lands not at all, tapped lands with cycling 20%, creature lands and scry or surveil lands 80%), tapped lands cost more, castable-on-curve is stricter (95% full, 75% none), and the mark is spread out (a typical deck about 5, was 8 to 9 for nearly all); the breakdown shows how often each land comes in tapped
- Power-Rank engines: a payoff that triggers only once each turn (Kwia Vigorbloom's Lotus) counts at most twice and gets no step up for many cards setting it off; Lotus, Treasure or Clue makers no longer count as token makers for 'whenever a creature enters' cards
- Deck builder: no more Owned marks or collection filter on the cards (everybody has every card)
- Power-Rank engines for attack decks in two pairs: what gets the team attacking (extra combats, haste, attackers made) with what pays off each attack, and what gets them through (flying, unblockable, double strike) with what pays off each hit; trample alone is no engine (Garruk's Uprising with Rolling Hamsphere)
- Power-Rank Speed: spells that cost themselves less count at about half their mana value (Ghalta 6 instead of 12, Blasphemous Act 5 instead of 9; convoke, delve, improvise, affinity too)
- Decks screen: the Card Collection tab is now Precons, every deck the server has in a tab per format (Commander, Brawl, Standard, Pioneer, Modern, Legacy, Vintage, Casual) and in it a tab per category (Wizards' precons, Game Knights, SCG VS ...; for the 60-card formats the weekly tournament decks, World Championship Decks, Duel Decks, Event Decks ...), with View deck and Copy to My Decks; the deck popup for the constructed formats has the same category tabs
- Power-Rank engines for more commanders: trigger doublers (Isshin, Felix Five-Boots, Elesh Norn, Mother of Machines), blink over two sentences (Roon of the Hidden Realm), life the opponents lost or noncombat damage to them (Florian, Niv-Mizzet, Visionary), damage boosts (Torbran) and counter doublers (Vorinclex)
- Power-Rank engines: up to 12 engines count, each next one a little less (no longer only the best four), and weaker cards make an engine worth less instead of none; four strong engines still about as much as an early infinite combo, a typical deck about 5 in Combos & engines
- Power-Rank engines for attack decks: cards that get the team in (extra combats, haste or evasion for all, evasion on equipped creatures) with cards that pay off each attack or hit (Saskia with Iroas, Daxos with Sword of Feast and Famine)
- Power-Rank engines found in many more decks (without any: 57% of the decks before, 34% now): spells decks (Guttersnipe, Young Pyromancer, Storm-Kiln Artist with the instants and sorceries), Mayhem Devil and other cards that watch any player sacrifice, and decks whose commander has a thin or no EDHREC page (partner pairs like Rankle and Torbran): a well-played card counts by what its rules text does, not just by being an artifact or a creature type
- Power-Rank: combos and engines also go in a straight line to full marks instead of a curve where one infinite combo was already 7 of 10; four strong engines are worth about as much as an early infinite combo (both about 6)
- Power-Rank engines: damage to each opponent counts as life loss (Impact Tremors, Weftstalker Ardent, Coruscation Mage with Ob Nixilis, Captive Kingpin), and "one or more opponents each lose" as a payoff; for life loss and lifegain a well-played card on the theme is an engine piece even when EDHREC rates it no special fit for the commander (Zulaport Cutthroat)
- What a card does now comes from Scryfall's Tagger (people tag every card by hand: removal, ramp, card draw, impulse draw, tutors, board wipes, counterspells, sacrifice outlets ...), read once a week, instead of guesses from the rules text: Orcish Bowmasters or Underworld Dreams no longer count as card draw, Zariel not as removal, Grenzo not as fast mana, land searches not as tutors; impulse draw counts as card draw, ramp from 6 mana on next to nothing; Find stinkers offers cards that do the same job (Ashes to Ashes: Deadly Rollick, no face burn); the Power-Rank, Find stinkers and engines all use the tags
- Power-Rank: card draw counts the cards drawn and how often (Rhystic Study more than Divination, Mind Stone only a little), ramp the mana each turn (Sol Ring 2) and the lands a spell puts out, interaction what a removal can hit (any permanent most, a narrow type less, bounce less, damage by its size) and abilities used again and again; speed also counts fast mana and cost reducers; these parts go in straight lines to full marks instead of curves that never reached 10
- Power-Rank and salt breakdowns (laid out anew: the rank with its bar, every part at a glance sorted by the points it adds, then each part in its own box with a small note and clean card lists; hover a card's name to see the card): click the Power-Rank (in the deck builder, Deck Info, the deck choice) for every part with its mark, weight and the points it adds, and the cards behind it: Game Changers, fast mana, tutors, the most and least played cards, removal, card draw and ramp by their weight, the combos (infinite ones marked) and engines, the most expensive cards, tapped lands and the cards hardest to cast on curve; click the salt for the deck's saltiest cards
- Canadian Highlander: a card's points show in its hover text at Canadian Highlander tables and in the deck builder's card info for Canadian Highlander decks
- Canadian Highlander: the deck choice shows only Canadian Highlander tournament lists, no more Commander precons or show decks; the Canadian Highlander lists of the last two weeks from BWheelerMTG on Moxfield join the tournament winners; the points list is checked when you sit down (the current list, at most 10 points)
- Synergy by the cards' text: the Power-Rank's synergy is now half the cards' rules text (the commander's themes read from its own text, such as tokens, life gain, sacrifice, artifacts, equipment, legends or a creature type, and how many of the deck's cards are on them) and half EDHREC's synergy; Deck Info shows a Synergy section (the share on theme, EDHREC's synergy, each theme with its cards, the cards fitting best and least), the Power-Rank's tooltip says it in words, and Find stinkers counts off-theme cards a little worse; the Power-Rank is the weighted mark straight on 1-100 (0 everywhere: 1, 10 everywhere: 100), not measured against the decks in the game; combos that loop or win the game (Commander Spellbook: infinite mana, damage, tokens …) get a bonus; engines count as combos too (a card that makes a commander theme happen with one that draws value from it, or with the commander in that role, such as Soul Warden with Karlov or Blood Artist with a sacrifice outlet; permanents with repeatable value and a strong EDHREC fit only, worth more the bigger their payoff (big: 5+ mana, 5+ damage to every opponent, extra combats or turns, 3+ tokens, 4+ cards; middling: 2+ mana, 2+ cards, damage to every opponent, a token; small payoffs such as a +1/+1 counter, scry or a little life count 30%; a payoff goes a step up with 15+ cards in the deck setting it off, two with 30+, so an Enchantress in a deck of thirty enchantments counts big) and the better their cards; auras and equipment work like enchantresses, tribes like lords with their members; each a third of an early two-card combo, shown in Deck Info); its weights: card quality 24%, interaction 21%, combos & engines 20%, ramp 12%, speed 10%, card draw 8%, mana base 5%; fast mana counts once, under ramp (no longer in speed and card quality too); speed, interaction, card draw and ramp scaled so a typical deck gets 5 of 10 (full marks at twice a typical deck) (synergy is no part of its own any more: its engines count under combos & engines, Deck Info still shows it)
- Find stinkers (deck builder, Suggest): the deck's weakest cards by EDHREC (played by few of the decks that could, little synergy with the commander), each with up to three better cards of the same kind (removal, board wipe, card draw, ramp, tutor; creatures and other spells whose rules read alike), in your colors and at most one mana more, to swap in with one click
- Deck builder: the bracket by the deck's name is a small plaque again (bracket, its name, Power-Rank and salt); the fold arrows point the way the search and the deck fold (up and down with the search on top, left and right side by side); List/Stacks is one toggle (on: Stacks) with its icon drawn in the game itself; the deck's art no longer reaches past its frame
- Deck art: the deck builder shows a square of the deck's art; click it to choose which part of the art shows (the deck boxes on the Decks screen are cut around the same place); List/Stacks is one icon switch; in Stacks a round switch in the middle of the divider between the search and the stacks puts the search on top or beside them; Deck Info is a big button beside Save and Back
- Deck builder tidied up: the header is two lines (the name, format, count, bracket and Power-Rank, Save and Back; under it the legality, List/Stacks, Suggest, Deck Info, Export); the legality line follows the format you pick; "Statistics" is now "Deck Info" on the right, with the bracket, Power-Rank, Game Changers and deck health on top and a green Refresh; the commander box shows only the commander and its colors; Suggest lands and Suggest cards sit in one Suggest menu; the search's filters fold away behind a Filters button; Group by and Sort by are drop-downs; in Stacks the search and the deck each fold away with an arrow button; the Show menu is gone
- Format info: an "i" button in the deck builder (beside the format) and in the deck selection explains the format: its deck rules, its banned cards (and restricted cards, banned commanders), Canadian Highlander's points list, the legal sets, and for Commander and Brawl the brackets, the Power-Rank and its parts, and the salt
- Bracket and Power-Rank apart: the bracket is Wizards' official Commander bracket (1-5) alone, and the new Power-Rank (1-100, whole numbers) rates the deck itself, weighted: card quality (how often EDHREC decks play its cards, Game Changers, fast mana, tutors), interaction, combos, speed (mana curve), synergy with the commander (EDHREC), the mana base (Frank Karsten: colors castable on curve, land count, tapped lands, costing fast decks more), card draw and ramp; interaction, draw and ramp count by how cheap and how good each card is; shown under the bracket in the deck selection, on the Decks screen, in the builder and at the table (its parts in the tooltip); bots facing your own deck pick show decks of its bracket and a similar Power-Rank
- Bot table talk fits the game: in a duel the bots no longer ask why they are attacked or talk about "the table", they speak head to head; Commander talk (commander tax, brackets, precons) only in Commander games, 60-card and Limited talk only there; when a card with a story hits the table (Sol Ring, Lightning Bolt, a Mox, Oko, Thassa's Oracle and about 70 more) a bot remarks on its Magic history or makes a pun on its name (Sad Robot, Storm Crow, Grizzly Bears, "didn't say please" for a counter, "Khaaaan!" for the Star Trek Khans, "UU, no", "Stonks" for Smothering Tithe...); the ~430 most played cards in the bots' decks (fetches, shocks, Signets, Steve, Mom, Gary...) got remarks too once a game; the bots talk more casually (slang, little fillers while they think) and nod to famous decks and plays (Combo Winter, Draw-Go, Storm)
- More card looks: commanders with their own entrances after their art: Veyran's fire and water maws, Zacama's footsteps through the board, The Gitrog Monster's swamp, Braids' black slime reaching for the screen's edges, Aesi gliding through a stormy sea, Omnath's green fire, Akiri swinging in on her rope; Decree of Pain's overlord casts his shadow over the battlefield; painted sparks, shards, leaves and drops instead of round dots, and no more ring flashes at the end of entrances
- More card looks: Stormcatch Mentor conjures plasma orbs and lightning (each prowess trigger strikes harder), Icetill Explorer a blue vortex with green spores, Resonating Lute flings ribbons of paint, Voice of Victory unfurls its red banner and sings, Windcrag Siege brings a gale and war banners, Enduring Vitality's golden elk spirit leaps (and again when it comes back), Underworld Breach cracks the ground open in a pillar of fire, Unnatural Growth falls in moonlight and makes your creatures surge each combat, Disciple of Freyalise swirls green ribbons of magic
- More card looks: Expressive Iteration paints strokes of fire and ice over the table while you choose, Silence blanks the opponents' portraits white for the turn, Ephemerate slices its creature apart and back together; sparks, embers, shards, leaves, petals and drops in the new looks are painted
- More card looks: Lotus Petal blooms in a ring of light and scatters its petals, Redirect Lightning bends blue lightning through the stack, Crackling Doom strikes each opponent's greatest creature, Snakeskin Veil wraps its creature in shed snakeskin, Buried Alive pours earth into the graveyard, Sevinne's Reclamation raises cards in golden light, Moldervine Reclamation's vines, Aura Shards' crystal shards, Warleader's Call's war banners, Branching Evolution's veins, Kindred Discovery's glowing find, Cruel Celebrant's and Bastion of Remembrance's drains
- New card looks: Seething Song erupts a pillar of lava, Flusterstorm whirls a storm round the spell it counters, Pact of Negation leaves a contract seal over you until it is due, Go for the Throat rakes with claws, Nature's Claim's roots crush its target, Decimate cracks open to each target, Wear and Tear break their targets with a red blow or a white tear, Consider lifts the top card in a blue glint

## Version 2026.11.16 · November 16, 2026
### Changes
- Star Trek creatures and ships fire phasers: their damage to a creature or a player is a red beam of light from the card with its own sound (Klingons, Romulans and Borg fire green, Cardassians and Ferengi yellow)
- Clearer sounds everywhere: the game no longer muddies the low mids of every effect and gives them more air on top; about 90 creature voices cleaned up (Bears, Wolves, birds, Elephants, Rhinos, Oxen, Spirits, Horrors, Hyenas, Griffins, Gods ...), Ravens and Crows have their own cry, a Klingon's "Qapla'!" is clear, a Warrior's roar no longer stops short, a burnt card's embers crackle like a real fire
- A creature with several types speaks as the more particular one: an Ape Beast as an Ape, a Bear Beast as a Bear; races before classes (a Goblin Rogue is a Goblin, a Human Warrior a Warrior)
- Bots talk more like their deck: a Star Trek, Middle-earth, Phyrexian, Bloomburrow, Duskmourn ... deck greets, attacks, wins and loses its own way, with a few famous lines; they remark on what really happens (a creature back from the graveyard, a stolen card, revenge on whoever took their commander, commander damage close to 21), grumble when it isn't going well, say "Mhm..." when they think long or "Decisions, decisions..." with many options, and tell a little story now and then instead of talking about nothing; art remarks only for really special printings
- After a tournament you can always start or join a new table (leaving through the standings kept you at the finished one, with no Leave button to press)
- A table that still holds you shows itself again with its Leave button whenever you try to start or join another one
- A game that has been silent for 30 seconds with no question for you asks the server for the table again by itself
- Cards a permanent exiled (impulse draw, Oblivion Ring) peek out from behind it in their own shape, no longer squashed
- Bots no longer give a creature an ability it already has when they can choose (Practiced Offense gives double strike to a lifelinker)
- Bots treat Desert's Due as removal, don't pay Marooned's {3} to tap a creature that is already tapped, and give Engineered Explosives the count that wipes their opponents' board, not their own (2 when nothing else fits)
- Limited bots' decks keep their set's basic lands

## Version 2026.11.15 · November 15, 2026
### Changes
- More commanders speak when they enter: Loot (every Loot card), Gisa and Geralf, Galadriel, Lathril, Ezuri and Rhys the Redeemed, each with three lines of their own
- Paying life sounds like it: a quick knife cut and a heartbeat; losing life to a spell or ability (Sign in Blood, The Sackville-Bagginses) is one deep heartbeat; both play the moment the life counter goes down, and never for damage (damage plays its hit)
- Damage from a spell or ability to a player has a clearer hit of its own, and hits sound at about one level whatever the damage: 1 damage is clearly heard, bigger hits a little louder, with their boom and thunder from 6
- +1/+1 counters climb up the scale: a creature getting several plays a quick rising run, several creatures one after another, each a step higher
- Clearer sounds: attackers' swings, Leonin, Dinosaurs, Sphinxes; Imps have five voices; small birds have a new chirp
- Bot turns are easier to follow: a spell right after a land gets its own pause, and every trigger stays on the stack a moment before it resolves (shorter the more there is)
- In combat the blocks overview comes first, then the hits; a trampler fights its blockers before the trample reaches the player
- A creature that lost all its abilities to another card (The Wondrous Wasp, Darksteel Mutation) shows a label saying so
- Autopay uses lands that make a color for life (Starting Town, Mana Confluence, the Horizon lands) when nothing else makes that color, and never below 2 life
- The second copy of the same trigger (two Biotech Specialists) is answered for you like the first
- Paying a mana ability's cost while casting (Gene Pollinator tapping a permanent) draws its arrow from that card, not from the spell
- The menu music no longer plays twice after leaving the Card Workshop
- Bots no longer aim a second ability at a creature their own removal is already taking, and no longer give a creature an ability it already has
- Weekly Standard: the World Championship 32 top 8 decks

## Version 2026.11.14 · November 14, 2026
### Changes
- Your commander's entrance plays every time it enters, also when you cast it again after it died (it only played the first time)
- Bots keep more for after combat: creatures that don't change the attack, and enchantments, artifacts and sorceries without a combat effect, wait for the second main phase, so their open mana can be a trick (they cast almost everything before combat)
- Suggest lands in a draft or Sealed takes one art of the set for all your basics, the five as a matching cycle; draft bots do the same
- Bots' basic lands come in one style that fits the format: a recent set in Standard, newer sets in Pioneer and Modern, the old frames (Alpha to Seventh Edition, Mirage, Urza's Saga ...) in Legacy and Vintage
- **Over 130 creature types have their own voice now**, from recordings: Elephants trumpet, Bears growl, Frogs croak, Bats chirp and flutter, Owls hoot, Ravens and Crows caw, small birds chirp, Hydras snarl with several heads, Krakens surface, Whales call, Griffins and Pegasi beat slow wings, Gods and Dragons sound by their color, Elementals by their element, and many more (Apes, Monkeys, Goats, Boars, Hyenas, Rhinos, Oxen, Foxes, Otters, Rabbits, Squirrels, Mice, Weasels, Raccoons, Badgers, Moles, Hippos, Sharks, Crabs, Fish, Turtles, Spiders, Scorpions, Sphinxes, Manticores, Basilisks, Kavu, Gargoyles, Walls, Plants, Nightmares, Illusions, Shapeshifters, Scarecrows, Imps, Banshees, Sirens, Satyrs, Halflings, Kithkin, Vedalken, Kor, Homunculi ...)
- Animal folk sound like their animal with a short spoken grunt: Leonin, Loxodon, Rhox, Aven, Nezumi, Kitsune, Ainok, Orochi, Viashino
- New sounds for the game itself: a commander's entrance (a choir and an anvil ring in a great hall), a planeswalker's (a portal zap and a whoosh), artifacts, Equipment, enchantments (a soft wind chime) and battles entering, a player knocked out (two distant bell tolls), winning and losing, a game starting, losing life by paying it, becoming the monarch, convoke, crew, embalm, persist, pumps, Equipment coming off, your untap step
- Many effect sounds redone from natural recordings: the whoosh in about 150 card looks, fire, lightning, thunder, ice, rocks, wood, leaves, flesh hits, stabs, knives, swings
- At the table and in the menus: chat messages, the draft clock under 10 seconds, rares and mythics in a pack, someone taking a seat at your table, a deck saved, a Season invitation, the end of a tournament (applause), and a quiet note when the game waits on your decision after someone else acted

## Version 2026.11.13.1623 · November 13, 2026
### Changes
- Drafts, Sealed and new tables start again after a reconnect (a second login on the same window lost its connection to the rules engine, and everything after that said "Could not create the draft.")
- A new website at mtg.becajin.de: features with pictures of every board style, the download and all patch notes

## Version 2026.11.13.1258 · November 13, 2026
### Changes
- **Star Trek** is here, complete: all 311 cards of the main set and all of Star Trek Commander, including the new mechanics (face a dilemma, assimilate, beam me up, Spacecraft and Station)
- Draft and Sealed with Star Trek boosters, packed the way Wizards packs them: planets in the land slot, the Klingon, LCARS, scene and classic Enterprise frames, LCARS shocklands, and a Stardates card in 1 of 25 packs
- The four Star Trek Commander decks to play: Federation Fleet (Jean-Luc Picard), Klingon Fury (Worf), Landing Party (Commander Spock) and We Are the Borg (The Borg Queen)
- The main menu shows the newest set on the right: its signature cards fanned out and Quick Draft, Quick Sealed and Quick Commander buttons to jump right in
- Bots in cube drafts pick by how CubeCobra's drafters rate the cards in that cube
- The rules engine is updated to the newest XMage, with its card fixes

## Version 2026.11.13.0846 · November 13, 2026
### Changes
- Choosing X counts what convoke, improvise and delve can pay (March of the Multitudes could only be cast with X = 0)
- Bots that can kill two opponents in one attack now do, instead of sending everything at one
- 24 more planeswalkers enter with their own name plate (Narset, Ugin, Karn, Kiora, Kaito, Ob Nixilis, Tibalt, Huatli, the Wanderer and more), each with its own lettering
- Ten new emotes: Laugh and point (Rakdos), Waiting… (Tinybones), Befuddled (Zndrsplt), Panic (Ral Zarek), Generous (Kenrith), Insane (Gisa grinning as on her wanted poster), Mad (Borborygmos roaring), Time is running out (Baral), Annoyed (Sorin), Snicker (Grenzo); the emote picker is grouped (Cheers, Respect, Thinking, Surprised, Upset) with each emote's name under it
- Signets and Talismans enter with their own object rising over the card, painted from each card's art, glowing in its two colors (Arcane Signet in gold), beside the mana swirl
- New Limited format: **Beejlander**. Like Sealed, but everyone gets 100 different random spells of 10 cents or less (88 commons, 10 uncommons, 2 rares or mythics, no lands) and builds a 100-card singleton deck from them, adding any basic lands; the bots play their best three or four colors with 40-45 lands. Quick Play or a table for up to 8, then Swiss rounds
- New entrances for 149 of the most-played permanents: Skullclamp, Eternal Witness, Sakura-Tribe Elder, Burnished Hart, Wayfarer's Bauble, Thran Dynamo, Expedition Map, Reclamation Sage, Hedron Archive, Esper Sentinel, Gilded Lotus, Phyrexian Metamorph, Mulldrifter, Acidic Slime, Ashnod's Altar, Wood Elves, Beast Whisperer, Caged Sun, Anger, Shadowspear; and Mana Vault, Coalition Relic, Darksteel Ingot, Rampaging Baloths, Dockside Extortionist, Scavenging Ooze, Grave Titan, Crucible of Worlds, Mother of Runes, Myr Battlesphere; and Panharmonicon, Psychosis Crawler, Mana Crypt, Whispersilk Cloak, Professional Face-Breaker, Tireless Tracker, Steel Hellkite, Clever Impersonator, Land Tax, Phyrexian Altar; and Consecrated Sphinx, Snapcaster Mage, Syr Konrad, Parallel Lives, Courser of Kruphix, Blackblade Reforged, Viscera Seer, Shriekmaw, Vedalken Orrery, Conjurer's Closet; and Idol of Oblivion, Etali, Mirror Entity, Meteor Golem, Loxodon Warhammer, Midnight Clock, Karmic Guide, Ramunap Excavator, Bane of Progress, Spark Double; and Farhaven Elf, Azusa, Greater Good, Foundry Inspector, Mirage Mirror, Ragavan, Champion of Lambholt, Duplicant, Bitterblossom, Knight of the White Orchid, Arbor Elf, Scute Swarm, Fleshbag Marauder, Coiling Oracle, Sculpting Steel, Archaeomancer, Ruby Medallion, Toski, Cursed Mirror, Liquimetal Torque, Bident of Thassa, Scroll Rack, Guttersnipe, Chasm Skulker, Noxious Gearhulk, Deathrite Shaman, Ohran Frostfang, Song of the Dryads, Loran of the Third Path; and Yavimaya Elder, Grasp of Fate, Beastmaster Ascension, Sheoldred Whispering One, Walking Ballista, Dauthi Voidwalker, Mangara, Felidar Retreat, Academy Manufactor, Warstorm Surge; and Managorger Hydra, Restoration Angel, Black Market, Gonti, Disciple of Bolas, Dictate of Erebos, Dualcaster Mage, Lifecrafter's Bestiary, Leyline of Anticipation, Altar of Dementia; and Terror of the Peaks, Etherium Sculptor, Oblivion Ring, The Ozolith, Zealous Conscripts, Sidisi, Mystic Forge, Talrand, Selvala, Plaguecrafter; and Venser, Emrakul the Promised End, Vanquisher's Banner, Dreamstone Hedron, Sapphire Medallion, Evolution Sage, Mind's Eye, Ophiomancer, Morbid Opportunist, Myr Retriever; and Darksteel Mutation, Scrap Trawler, Nevinyrral's Disk, Curse of Opulence, Combustible Gearhulk, Zendikar Resurgent, Imprisoned in the Moon, Utopia Sprawl, Unwinding Clock, Loyal Apprentice; and Terastodon, Ulamog the Ceaseless Hunger, Phyrexian Reclamation, Elemental Bond, Phantasmal Image, Mimic Vat, Grim Monolith, Goblin Bombardment, Butcher of Malakir, Palladium Myr
- More trigger looks: Terror of the Peaks's fire, Oblivion Ring's exile, The Ozolith's counters, Zealous Conscripts's steal, Sidisi's exploit, Talrand's drakes, Selvala's mana, Plaguecrafter's edict
- Their triggers have looks too: Managorger Hydra's counters, Restoration Angel's blink, Gonti's peek, Disciple of Bolas's feast, Dictate of Erebos's toll, Dualcaster Mage's copy, Altar of Dementia's mill
- Walking Ballista's pings loose a bronze bolt; Felidar Retreat's landfall and Warstorm Surge's trigger have their own looks
- The Swords of X and Y (Fire and Ice, Body and Mind, Light and Shadow, War and Peace, Truth and Justice, Sinew and Steel, Hearth and Home, Forge and Frontier, Once and Future, Wealth and Power, Feast and Famine): each sword painted after its art stands over the card in a wind from its point, its two colors streaming off its edges, as it lands and when it's equipped
- Guttersnipe's trigger: a fire rune reticle closes on each opponent, then a firebolt
- Safer server: tables, drafts and chat need a login; names, deck names and chat are plain text on one line; oversized messages are cut off as they arrive; saved seasons and replay stars survive a server rollback
- Settings changed while the connection was down are kept (at reconnect they go to the server, instead of the server's older copy coming back)
- Deck changes made offline wait for the login to be confirmed before they go up (a stale login no longer loses them)
- Tapped cards stay turned in the effects that lift them off the table (they started upright)
- Lands only pile up with their twins: Sagas at different chapters and lands with counters get piles of their own
- Targets in a graveyard, in exile or in a hand are named in the prompts (they showed as "?")
- Card texts in tooltips and the zoom show dashes and bullets instead of "&mdash;"
- Hero of Bladehold's battle cry plays once (its own horn, not the keyword's look on top)
- The mana and counters of the four-player rows shrink back as they're spent
- Questions like "Delete this deck?" or "Leave the draft?" come in the game's own window instead of a plain grey one (Escape or a click beside it: no; Enter: yes; deleting and leaving in red)
- Checkboxes and sliders in the game's gold, and every window and popup with the same frame and the same ✕ in its corner; Escape closes the popup on top first, not the screen behind it
- A new theme recolors every screen at once, the menu and Settings too (they kept the old gold until a restart); section headings in one size; success, warning and error colors and the red of Delete and Abort the same everywhere

## Version 2026.11.10.1942 · November 10, 2026
### Changes
- The commander art comes in one small pack per set: updates with new figures download only those, and the old 2.6 GB pack is removed

## Version 2026.11.10.1757 · November 10, 2026
### Changes
- Choosing a target on the stack: identical triggers are shown apart, in stack order, each saying when it resolves, what it aims at and what already targets it
- The card preview no longer stays on screen when the card or window you were pointing at disappears
- A planeswalker's ability on the stack shows its loyalty numbers with the one being used lit up
- Cards in your hand show what they cost right now when reductions or increases change it (green cheaper, red dearer)
- Pointing at your permanent shows what its abilities cost right now, when that differs from the printed cost
- The cards on the stack are larger, and the same size in duels and multiplayer (Settings: Stack card size, Large or Standard)
- Spells and abilities stay on the stack a little longer in games with bots
- Cards dissolve, burn and shatter in their table frame, without growing or changing their picture first
- One effect on many permanents now plays their animations together in quick succession, for every card
- The ability text on stack cards fits the printed text box, takes its color and leaves power/toughness free
- Target arrows show for the top two items on the stack, and for any other while you point at it
- Everything goes to the small stack; its arrow opens the large window
- A permanent pulses as its ability triggers, and the stack steps aside from the permanents behind its abilities
- A yellow line runs from a permanent to its ability or trigger on the stack
- All targeting arrows are deep orange
- Abilities and triggers pop out of their permanent and fly onto the stack as a card showing only that ability (Settings: Abilities and triggers)
- Modal spells and abilities on the stack show only the modes chosen
- The rules of a new table are a dropdown
- Planeswalkers each get a name plate as they enter: their own for the big names (Jace's illusion glass, Liliana's chains, Oko's bark and antlers and more), a plate of their color for everyone else, each plate with lettering of its own
- Bots aim damage behind a "you may pay" at their opponents (Lightning Rift went at their own face)
- Bots use Rogue's Passage and other "can't be blocked" effects when that creature, with its own pumps, kills a player
- Bots count trample when they look for a lethal attack and when they keep blockers home
- Bots don't tap their attackers for convoke before an attack that kills a player, or a big attacker nobody can block
- Bots aim triggered damage at an attacker that would kill them, use mana-sink drains like Blight Pile, hold pumps until blocks and don't cast pumps that change nothing
- Bots stop paying life to Sylvan Library when it would leave them in danger
- Bots keep mana Auras like Utopia Sprawl off opponents' lands, and don't use "may destroy" effects on their own permanents
- A creature forced to attack (goad, "attacks each combat") now shows as the attacker, not the creature you clicked last
- Six show decks with cut-off or differently spelled card names repaired: five can be played now, one (98 cards) in its episode
- Bots talk: short lines in speech bubbles at their portraits when something happens at the table (Settings can turn it off); in a duel they only say what fits two players; they get salty when they miss land drops, happy when a combo works, and chat about cool art now and then
- Zombies rise out of the ground whole, no longer squashed
- Cards show their first printing's art unless the deck picks a printing or the card was drafted
- Draft and Sealed pools show each card as you opened it; different versions of a card stay separate
- Suggest lands: a booster draft or Sealed gets random basics of the set's own art; constructed decks (now with the button too) and cubes get your favorite lands, chosen in the Profile
- The first time Quick Play opens it no longer jumps as the season row arrives
- Show decks: a list that breaks the deck rules (too many cards, added colors, odd commanders) can be played in its episode (Episode only), not as a deck of its own; decks that can't be played are greyed and say so, and Play this episode says how many of its decks can't be played
- New music: five slower Tavern pieces for the long loops of a game; the faster pieces moved to the menus

## Version 2026.11.08.2017 · November 8, 2026
### Changes
- Choosing a deck: a long description scrolls in its own room, the buttons stay in the frame

## Version 2026.11.08.1949 · November 8, 2026
### Changes
- Seasons can give each game a stipulation: a budget, colors, a bracket, commanders from certain sets and more, combined as you like. The deck builder opened from the season shows that game's limits live
- More stipulations: a price per card, the commander's type or rarity, a mana value limit, no staples, basic lands only, bad tribal, and rule breakers: add a color, double partner, any legend as commander
- Setting up a season is a wizard now (name and look, rounds, bonus points, stipulations, a last look); stipulations come from a list of templates, and admins can save their own
- Commander draft in seasons: four commanders that keep the game's limits are on offer; the first game of a season by a die roll, later ones at the end of the game before, the fewest points first. You build your deck for next week around your pick
- Budgets are now checked by the server's own card prices
- A new season bonus: after the game, rate the other players' decks for flavour with stars; the best one gets the points
- Bots time flash creatures that tap on entering (Eddymurk Crab): before your attack at your best attackers, in their own turn only for a much bigger attack, else at your end step
- After leaving a draft or sealed tournament, a Quick Play game's end leads back to the menu again, not to an empty tournament table
- Draft and Sealed bots no longer sideboard in cards of colors their deck can't cast between the games of a match
- Bot deck building: a 17th land instead of a very weak 24th spell, only real cantrips count toward cutting a land, and cards players rarely maindeck count less
- In a game, a small button on your portrait shows your deck's list as it was built, by card type (not its order, not what's left)
- Autopay: Cavern of Souls and other lands whose mana only certain spells may use are tapped first for such a spell, by that ability: a creature of the chosen type can't be countered
- Updating from inside the game works when the path to your user folder has an umlaut or other special letter; if the files can't be copied the game now says so and sends you to the download page
- Commander decks by category: tabs for Wizards precons, SCG Commander VS, Game Knights, Shuffle Up & Play and Commander at Home, over 2700 playable lists from the shows, 100 to a page
- A show deck tells its episode, pilot and theme; bots at the table take decks from the same show
- Play this episode: the bots take the other decks of that episode, in Quick Play and at a table you created. Show decks are played as they were, with cards banned since
- New format: Brawl (Quick Play and Create, 2 to 6 seats), with the Throne of Eldraine Brawl precons and the shows' Brawl decks
- Creatures have voices when they enter: beasts by size, zombies, skeletons, vampires, demons, insects, goblins, angels, snakes, birds, cats by size, wolves, dogs and dinosaurs, with their own volume slider
- Sounds end softly instead of stopping hard
- Miracle has its own look: a shaft of light on the player, whatever the card; a miracle spell no longer plays its look twice
- Hundreds more commanders step out as cut-outs
- Decisions are clearer: a click behind Look at the table no longer answers, only legal clicks count as picks, the arrows end with the question and follow cards to side seats, Whole table holds for the whole spell, and the texts say what is asked (Choose one or two, 1 of 2 chosen)
- A card no longer stays large for a moment after leaving the zoom view
- X spells: the highest X counts cost changes such as Zimone's discount
- Bot turns keep their pace at every game speed, also in big Commander turns
- Bots in multiplayer weigh who is most dangerous (engines and resources most) for their attacks and removal, ease off a player already beaten down, and keep an answer for a real threat
- Bots block a commander whose hit would be lethal commander damage
- Deck builder: Export copies the list for Moxfield, Archidekt or MTGO, or saves it as a file; search results your deck can't hold more of are greyed out; the stacks keep their layout while you click cards away
- Seasons: a list of stipulation templates, admins choose the commanders on offer in a draft and can delete a season; season games wait for their commander draft

## Version 2026.11.06.1912 · November 6, 2026
### Changes
- Deck builder: beside the big card a box with what a card costs in its printings, how popular it is (share of decks, EDHREC rank, as commander, salt), where it's legal, its rules text and more
- Deck builder, list view: pointing at a card in the search shows it big over the deck list, no longer over the cards you are choosing from
- Deck builder: a sort by price, and pointing at a card in the search shows what it costs above the card (Cardmarket, in euros)
- Deck builder: ascending or descending for every sort
- Deck builder: choose several sets at once, in a window with every set grouped by type and block, with a search bar
- Deck builder: a Land filter among the colors: with a color it shows the lands that make that mana (green and Land: every land that adds green). It replaces Basic lands; Playable only is gone for now
- Deck builder: with the Legendary filter on, a sort "Popular as commander" (by EDHREC's list of commanders)
- Deck builder: a dropdown beside the colors: cards that contain any of the chosen colors, all of them, exactly those colors, or none of them; in a commander deck also "Is commander color identity" (it replaces the Commander colors button)
- Deck builder: the search results are as sharp as the cards on the table
- The emote button moved from the chat window to a small round button on your portrait, so it no longer covers your library, graveyard and exile
- Deck building in a draft or Sealed has a Leave button
- New house rule, Two land drops: everyone may play an additional land on each of their turns
- New house rule, Creatures have haste: all creatures have haste
- New house rule, Scry every upkeep: at the beginning of their upkeep, each player scries 1
- New house rule, Cheaper first spell: the first spell each player casts each turn costs {1} less
- New house rule, Second wind: at the beginning of their end step, a player with no cards in hand draws a card
- New house rule, Lifelink commanders: commanders have lifelink
- New house rule, Fallen commanders pay: whenever a commander dies, its owner creates a Treasure
- New season bonuses an admin can pick for a season (existing seasons stay as they are): Pacifist (won a game of at least 5 rounds without casting a creature spell), Without the commander (won a game of at least 5 rounds without casting their commander), Last stand (knocked a player out while at 5 life or less), Giant killer (won with the deck in the lowest bracket at the table, alone in that bracket), Token strike (knocked a player out with damage from a token in the final blow), Overkill (dealt 20 or more combat damage to players in one turn), Big spell (cast a spell with mana value 10 or more)
- The New season form is wider and its list of bonuses scrolls, so the form always fits the screen
- Sealed: your boosters are torn open one after another, the rares and mythics gather on the table, and a Build button takes you to deck building
- Commander cut-outs for every Captain America, Doctor Doom, Invisible Woman and Iron Man (with Tony Stark)
- Opening a draft pack: the booster drops onto the table, is torn open with light pouring out, and its cards fly to their places; rares and mythics flare as they land
- The House rules emblem is now a child's crayon drawing
- Tezzeret the Seeker steps out of his card on an etherium plate
- New card looks, the last of the players' decks: Sting, Stingerquill Voxmancer, Stock Up, Stoneforge Mystic, Tekuthal, Temporal Trespass, The Destined Black Mage, The Earth Crystal, The Infamous Cruelclaw, The Seriema (the ship flies across), Theater of Horrors, Thermo-Alchemist, Thousand-Year Elixir, Thraben Charm, Tinybones, Tivit, Tower Defense, Tromell, Unstable Amulet, Valakut Exploration, Virtue of Courage (the table cracks with lava), Vivi's Persistence, War Machine (it flies in firing), Weftstalker Ardent, White Sun's Twilight, Wild-Magic Sorcerer, Wirewood Channeler, Wizard's Staff, Wolverine Riders, Wrenn's Resolve, Wyll's Reversal, Yuna and Zimone
- New card looks, each after its artwork: Red Elemental Blast, Relic of Legends (the hammer in lightning), Rishkar, Rosie Cotton, Sanctum of Stone Fangs (fangs of stone over the table), Scavenging Ooze, Sculpting Steel, Secure the Wastes (a sandstorm), Semester's End (caps in the air), Sensei's Divining Top (it hops onto your library), Share the Spoils, Sigarda's Aid (the angel glides down), Skrelv's Hive (a swarm of mites), Sokka, South Wind Avatar, Sphinx of Foresight, Spiteful Banditry, Split Up (the table cracks in two), Staff of the Storyteller and Steelshaper's Gift
- New card looks, each after its artwork: both Nahiris (Heir of the Ancients steps out of her card on a stone plate), Nalfeshnee, Nautiloid Ship (the ship glides across the table), Nibelheim Aflame (the table burns, Sephiroth in the fire), Open the Way, Oracle of Mul Daya, Painful Quandary, Part the Waterveil (the floating island), Party Thrasher, Passionate Archaeologist, Patrolling Peacemaker, Pentad Prism, Plargg and Nassari, Pristine Talisman, Prosper, Puresteel Paladin, Rasaad yn Bashir, Reckless Fireweaver and Reckless Impulse
- Bots play a few spots better: they counter with Refute even with no other cards in hand, keep the better copy when the legend rule hits, save a Treasure for the spell they planned, don't spend their mana into a ward they can't pay, and wait with an instant for the creature that hurts most
- Bots read more spots right: damage redirected to their own creature (With Great Power) is no longer treated as life they can spare, they don't kill their own creature when it is stolen for a turn, they keep counterspell mana up against a card they saw go back on top of your library, they count on the token when recruiting, they cast a creature before combat to saddle a Mount, and they read Evolving Wilds as fixing for a splash

## Version 2026.11.05.1318 · November 5, 2026
### Changes
- Emotes: a face button by the chat opens 24 emotes, and yours plays beside your portrait for everyone at the table: happy (Ragavan), laugh (Krenko), cackle (Liliana), well played (Teferi), GG (Elspeth), triumph (Elesh Norn), boast (Nicol Bolas), battle yell (Garruk), amazed (Squee), thinking (Ugin), intense thinking (Urza), suspicious (Alquist Proft), coin flip (Krark), calm (Nissa), healing (Ajani), no no no (Dovin Baan), disoriented (Fblthp), blank stare (Storm Crow), salty (Jace), disappointed (Spore Frog), sad (Grief), angry (Chandra), table flip (Tibalt) and scared (the Gilded Goose)
- Commander voice lines are clear and play to the end: nothing cuts them off any more, effects and music step back while they speak, and a card with its own line no longer roars over it. The Ur-Dragon's lines are new: the voice in front, thunder and cave echo behind it
- More planeswalkers step out of their card, each with its own name plate: Kaya, Geist Hunter (a white ghost cloud) and Chandra, Dressed to Kill (her name burning)
- Moxen enter as their own painted jewel: Chrome Mox, Mox Jasper, Mox Amber and Mox Opal
- A new font to choose in Profile > Look: Metal Mania (fiery titles, readable text)
- New card looks, each after its artwork: Empowered Autogenerator, Enthusiastic Mechanaut, Frontier Siege (the crest of your side), Great Forest Druid, Greenwarden of Murasa, Gyre Sage, Headliner Scarlett, Herald of Secret Streams, Hostile Hostel (the haunted manor rises), Increasing Devotion, Imperious Perfect, Inexorable Tide, Ingenious Artillerist, Iridescent Vinelasher, Jaws of Defeat (the jaws snap shut), Joraga Warcaller, Kellogg, Kessig Flamebreather and Laelia
- New card looks: Abyssal Harvester, Advanced Reconstruction, Aettir and Priwen, Akiri, All Will Be One (Elesh Norn rises in red mist), Arachnogenesis (a web across the table), Arwen, Ashes to Ashes, Atemsis, Baron Bertram Graywater, Biorganic Carapace, Bitter Triumph, Black Market (a rain of coins and black gems), Catapult Fodder, Cauldron of Souls, Champion of Lambholt, Chandra's Incinerator, Chasm Skulker and Chord of Calling (a griffin circles while you choose)
- New card looks: Commander's Plate, Coruscation Mage, Cosmic Cube, Creeping Bloodsucker, Crystalline Giant, Culling the Weak (hacked apart, black orbs rising from the mist), Damning Verdict (the gavel falls), both Danithas (before their stained glass), Danse Macabre, Doom Variant, Fecund Greenshell, Future Sight, Lavaspur Boots, Leyline Axe, Lifecrafter's Bestiary, Llanowar Tribe, Lux Cannon, Magewright's Stone, Magus of the Candelabra, Mahadi, Marwyn, Mass Calcify, Master Biomancer, Merciless Eviction (a black sun), Merry, Mind's Dilation and Mnemonic Betrayal
- Draft bots weigh how much a card improves their deck when drawn a little less: fewer thin decks
- New card looks after their artwork: Dazzling Theater (the curtain parts), Delina, Wild Mage (her d20 burns), Doran, Besieged by Time, Duelist's Flame, Elvish Warmaster, Experimental Augury, Extended Absence (a violet rift), Ezuri, Claw of Progress, Fathom Mage and Florian, Voldaren Scion (his violin)
- Planeswalkers with a cut-out step out of their card as they enter, like commanders but smaller, with their name and loyalty (Elspeth Tirel first, sun rays behind her)
- New card looks after their artwork: Drana and Linvala, Expel the Interlopers (a dragon of white-gold fire), Hour of Reckoning (a curtain of golden light), Imperial Seal (the sealed letter), Flowering of the White Tree (the White Tree grows), Ghost Vacuum, Heartless Summoning, Gandalf, Goblins' Bane, Elspeth Tirel (all three abilities) and Ezuri's Predation (the beasts leap at their prey)
- The rope is easy to see now: a burning rope across the middle of the table with the name of whoever is holding up the game (the bar under their portrait is thicker too)
- New card looks for cards in your decks, each after its artwork: Reclamation Sage (a lash of green light, the target breaks into stones and moss), Forgotten Ancient (vines climbing round it), Entomb (a great hand out of the grave takes the card), Roaming Throne (its heavy steps), Welcoming Vampire (bats and crimson mist), Decree of Pain (a violet lightning storm), Demonic Counsel (shadow hands and whispers), Dusk (the sun sets, big creatures fade into the dusk), Shamanic Revelation, Dawn's Truce, End the Festivities (fireworks) and Elvish Archdruid
- Ponder has its own look after its M10 art: three dark orbs with glowing rims in a misty night sky, a pale hand reaching up, one orb sinking into your hand
- Many copies of the same trigger resolving one after another (The Meathook Massacre's drains and life gains after a wipe, Blood Artist) now overlap and speed up instead of playing one by one
- A spell or ability that deals a varying amount of damage (Scourge of Valkas' X, Fling) shows how much next to its arrow
- New looks: Gray Merchant of Asphodel (black smoke round the table, the merchant rising, a drain from every opponent), Living Death (every creature rots away, then the dead walk out of the graveyards through the mist), Doomsday Excruciator (the libraries crumble into ash but for six cards)
- Updates are much smaller: the game is split into parts (code, effects, commander art, sounds, backgrounds) and an update downloads only the parts that changed. MTGCommander.exe itself stays the same file from update to update, so Windows Smart App Control should stop blocking it after each update
- Draft bots stay in their colors instead of jumping lanes over what a returning pack is missing, and build stronger decks for it
- Draft bots that come up one playable short no longer play an 18th land: they splash the best card of a third color instead (23 spells, 17 lands)
- Draft bots in Outlaws of Thunder Junction, Murders at Karlov Manor and Wilds of Eldraine draft and build their decks properly again: a card that rewards outlaws, players or spells made them take the first card of the pack
- New card looks: Austere Command (a great rune of glittering gold dust whose sparkle wave destroys), Farewell (a white hand comes apart into a flock of butterflies that carry everything away), Windfall (gusts tear the hands away), Sink into Stupor (the card sinks into a swamp), Doubling Season (its golden twin, x2 on every doubling); plus Ephemerate, Sovereign's Bite, Ulamog's Crusher, Natural Order, Gaze of Granite, Frost Bite and the shield counter break
- The AI no longer bounces your creatures with an enters effect, only to let you play them again (Into the Roil on Flametongue Kavu)
- The AI no longer sacrifices a permanent for a pump that doesn't win, and no longer channels a card for a land with lands in hand
- The AI no longer thinks a menace creature can't be blocked when it has two blockers, so it stops throwing creatures away
- Sacrifices look like what took them and what for: devoured creatures are bitten apart, altars crush them into mana, vampires drain their blood, protection outlets light a halo while the creature explodes in light, edicts rip or claw them, Phyrexian outlets melt them in acid, Food is eaten bite by bite, and more
- 123 more commanders make their entrance as cut-out figures (605 in all), among them Gollum, Arwen, Lobelia and Zegana
- The game has its own icon in the taskbar, the window and on the program file instead of the Godot icon
- The AI no longer makes a creature temporarily bigger but more fragile when a blocker would kill it and no attack follows (Flexible Waterbender)
- The AI uses Blood tokens only to discard a spare card, not the spell it is waiting to cast
- The AI no longer pays life to equip leftover equipment (Dark Knight's Greatsword at 5 life)
- The AI no longer spends cards or mana on effects that end with the turn unused: pumps, first strike or flying outside a fight, a creature animated with no attack after it, damage that kills nothing
- In answer to your spells the AI no longer fires off abilities that change nothing
- The AI no longer discards two good cards for an extra cost like Rona's recast from the graveyard; it still does with spare lands

## Version 2026.11.03.1229 · November 3, 2026
### Changes
- The AI no longer sacrifices a land for a cost while it is short of lands and has something else to give
- Against Shakedown Heavy and similar attackers, the AI only lets you draw when the hit would leave it low
- The AI casts Agonizing Remorse, and can use Memory Leak, Psychic Intrusion and similar "look at their hand and take a card" spells at all (it never targeted the opponent with them)
- The AI no longer casts Argentum Masticore and similar "discard a card or sacrifice it" permanents with no card left to discard
- The AI no longer warps a creature that does nothing the turn it enters (Bygone Colossus exiled before it could attack)
- The AI no longer spends a creature's own until-end-of-turn boosts (oil counters, pumps) when the creature can't use them that turn
- Draft bots build stronger decks: weak cards at most once, no synergy cards without their support (Graf Harvest without Zombies, lifegain or spell payoffs without enough lifegain or spells), the cheaper card when two are about as good, and at most one combat trick or situational card and two draw spells unless their deck wants more

## Version 2026.11.03.0901 · November 3, 2026
### Changes
- Draft bots build better decks: they judge cards by how much they actually add to the decks that play them (17Lands), run fewer auras and pump spells than creatures can carry, and no longer fill slots with weak artifacts like Terrarion
### Fixes
- The AI no longer attacks into Flameblade Angel and similar cards when the pings for each attacker would kill it
- Madness asks you whether to cast the card (it was cast by itself, the mana tapped for you)
- The roll for the first turn shows on a clean table: no menus or game panels behind the dice (the first game of a tournament or Quick Play still had some)

## Version 2026.11.02.2349 · November 2, 2026
### Added
- Tournaments: a Watch button on the other players' running matches
### Changes
- Your turn starts with a deep bell you can hear over the music (it was there, but too quiet)
- Sealed: 20 minutes of deck building (was 10); the settings show all six boosters
- Zoom views are wider, so more cards fit; piles of identical cards hold at most 4 (more start a new pile) and spread further apart, easier to click
- Mulligan: the view follows your answer right away (Keep: back to the table; Mulligan: the old hand goes while the new one is dealt)
- Small life drains (1-2 life, Screeching Soulbreaker) play faster
### Fixes
- Sealed table settings: the Create table button was off the bottom of the screen (the settings scroll now)
- Attack all: the arrows to choose whom to attack start from your attackers, not from a land you tapped
- Blocking a menace creature with one creature now says it needs two or more (it silently did nothing)
- Zoom view: clicking a pile picks its next card (it only counted up the front one, so you couldn't select more)
- Ward: its flare and sound play once, not again and again

## Version 2026.11.02.1953 · November 2, 2026
### Added
- 80 more commanders step out of their card art when they enter (482 in all): Akroma, Angel of Fury, Muldrotha, Karador, Chulane, Maelstrom Wanderer, Koma, Yarok, The Locust God, the Final Fantasy X guardians and more
### Changes
- Deck builder, Curve split: the cards of each mana value are stacked (creatures above, other spells below) instead of laid out side by side
### Fixes
- A creature pushed toward the lands (choosing a target) is drawn over the lands instead of sliding under them
- A combat trick on a creature in combat: the creatures it fights stay in view while you choose the target
- The next game of a match starts on a clean table: the dice no longer roll over the last game's board, log and phase bar
- The AI uses counterspells when they matter: Syncopate and other "unless they pay X" counters ask for more than the opponent has left, and a counter is no longer held through every creature while it is ahead
- The AI uses removal that only hits small creatures (Cut Down, Fatal Push and the like) on the creatures it can hit, instead of keeping it for a bigger threat it could never answer
- The AI sees creatures that grow (a +1/+1 counter each spell, each upkeep, each creature entering) as the threats they become, and aims its removal at them
- The AI keeps permanents that make a creature token again and again (Oni-Cult Anvil) instead of sacrificing them for a one-time gain
- Dragonhawk, Fate's Tempest deals its end step damage also when an opponent has already left the game

## Version 2026.11.02.1700 · November 2, 2026
### Added
- View deck in the deck popup: any precon, weekly deck or your own deck as small cards with their counts; hover a card to see it big
- Drafting: copies of a card in your deck and sideboard show as one card with x2, x3 on it
- 68 more commanders step out of their card art when they enter (402 in all): Glissa Sunslayer, Gisela, Drana, Elenda the Dusk Rose, Massacre Girl, Selvala, Bartolomé del Presidio, the Doctors and their companions and more
### Changes
- The server collects the 17Lands ratings of every draftable set in the background (only what it doesn't have yet, or what 17Lands has updated since; new sets are checked daily for their first 30 days), so draft bots have real card ratings from the first draft of a set
- The weekly decks are refreshed every Monday morning, so the weekend's tournaments are in
- Weekly decks always show their colors (taken from the cards' mana costs when the source has none)
### Fixes
- Xu-Ifit, Osteoharmonist: the creature it returns no longer keeps its enters abilities
- Sneak (Teenage Mutant Ninja Turtles): a creature cast with sneak now enters tapped and attacking, like the creature it replaced
- Game log: an exiled token shows its name instead of "a face down object", and unlocking a Room door names the Room; a Saddle activation says what it does, and "can't untap / can't get counters" notes appear once a turn instead of many times; "doesn't untap" notes (Ty Lee) name the creature instead of repeating the whole card text
- The AI keeps Snakeskin Veil and similar protection for removal instead of casting it into an empty board for the counter
- The AI casts creatures like Unsparing Boltcaster after combat, when their enters ability has a damaged creature to hit
- The AI picks the right X for reanimating vehicles like Dune Drifter, and no longer casts Argentum Masticore with an empty hand
- The AI casts blitz creatures for their full cost when it has the mana, so it keeps them
- The AI no longer sacrifices good creatures for a small optional reward (Scavenger's Talent gave up three creatures to get one back)
- The AI casts its equipment with mana it would otherwise leave unused, instead of holding it for turns
- The AI no longer sends creatures into blockers when the attack can gain nothing (a lone 1/1 into two 2/2s)
- "Choose a creature type" (Realmwalker, Moritte) names the type the bot's deck shares instead of always Shapeshifter
- The AI fights with "fights up to one target creature" auras and cards (it always left the fight empty)
- The AI no longer returns its own lands with Kazandu Stomper for nothing, and takes a land from "put a card into your hand" effects when it is short of lands
- Tomb of Annihilation: bots no longer sacrifice or discard their best card in Veils of Fear and Sandfall Cell
- Draft bots build decks that cast their spells: three colors only when the mana really supports it, splashes only when worth what they cost the main colors, a one-card second color treated as a splash, and on-color tri-lands played
- Draft bots pick dual lands their deck will play, and skip a third copy of a legendary creature (two of a good one are fine)
- Draft bots avoid top-heavy decks (no more four 6-drops with nothing at 4-5)
- Draft bots draft three colors only with fixing (outside sets built for it), and stick to the color combinations a set supports
- Draft bots no longer count counterspells as removal or play cards whose plan the deck lacks (Tolarian Terror without spells, affinity with none of the type)
- Draft bots play at most two copies of a combat trick
- Draft bots value creature lands (the Restless lands), play one land less with several cheap draw spells, and skip cards that count a type they barely have (Bat Colony without Caves)
- Draft bots always take a bomb when they see one, and Strixhaven Learn decks draft Lessons and keep some in the sideboard to fetch
- Draft bots give a deck's second color enough lands, play any-color lands, count cheap land searches as lands, and stop picking cards far below the best one
- Draft bots play enough creatures (no more 2- or 8-creature decks) and leave out cards that lock their own deck (Codie, Vociferous Codex) or need snow they don't have
- The AI exploits with Infernal Captor (and similar) when the one-turn steal hits hard: a cheap creature for their big one, not a real creature for a small attacker
- The AI puts reach and flying Auras (Reach for the Sky) on the creature that can then stop the opponent's flier, not on one with deathtouch
- The AI keeps Hakoda, Selfless Commander (and similar "sacrifice: your creatures get a buff this turn") for when it saves something: removal on the stack or a creature about to die in a fight
- The AI puts keyword counters where the keyword is new: Beorn the Fierce's trample counter no longer goes on Beorn itself
- The AI no longer taps its own creatures or already tapped ones with "tap one or two target creatures" (Gaze in Wonder)
- The AI uses its combat tricks after the blocks: it sees which creatures die in each fight, so it saves a blocked creature (indestructible, back to hand), bites a blocker or pumps to win the fight; protection like indestructible waits for the blocks instead of going on an attacker before them
- The AI counts tokens that come later (The Eagles Are Coming!'s 4/4 Bird at the next upkeep)
- The AI plots its cards: with mana left over at the end of its turn, a card with plot goes to exile, to be cast free on a later turn (it never plotted; a free cast it had chosen once was also skipped when it played its land first)
- The AI blocks big tramplers correctly: its forecast let a trampler's damage through a blocker too tough for it, so it blocked something smaller and took more
- The AI no longer blocks Anzrag, the Quake-Mole (and the like) when the extra combat its block brings would kill it
- The AI watches its library: with few cards left it stops surveiling them into the graveyard and avoids cards that mill itself (it once decked itself while far ahead)
- The AI foresees its own creatures' life-loss triggers (like Savanti Romero's) and gains life first when they would kill it
- The AI no longer buys Class levels whose abilities can't do anything on the board (Scavenger's Talent without a way to sacrifice)
- The AI doesn't attack into a blocker that can pump itself to win the fight (Desolation Prowler)
- The AI uses its creatures' tap abilities (like Iron Spider's) after your combat instead of tapping its blockers in its own turn
- When you attack, the AI plans its removal together with its blocks (including flash creatures it can still cast): it kills the attacker it can't block well, not just the biggest one
- The AI saves "exile until the next end step" cards (Hide on the Ceiling) for your combat or a winning attack, instead of clearing blockers that come right back
- The AI no longer sacrifices a creature to copy a counterspell when there is nothing else to counter (Make Disappear), which made it skip the counter entirely
- The AI plays a basic land before the land side of a double-faced card, keeping the spell side for later
- The AI no longer pays a kicker that makes it discard a full hand (Battlewing Mystic)
- When the AI must sacrifice a creature, it keeps the ones with valuable abilities (card engines, lords), not just the biggest bodies
- Abilities that tap the AI's creatures (Siege Zombie) wait until after combat, so those creatures can attack or block first
- The AI no longer puts an Aura on a creature that will be exiled at end of turn (unearth)
- The AI no longer casts Codie, Vociferous Codex while it still has creatures to cast (Codie stops permanent spells)
- The AI values its creatures' "when it deals combat damage to a player" triggers when attacking (Norman Osborn attacks now)
- The AI attacks its battles only with creatures your blockers can't simply kill, never with 0-power creatures, and not at all when it can win by attacking you
- When the AI discards, it keeps a land of a color it still needs over a plain land drop
- The AI doesn't loot with an empty hand (Faithless Looting would only throw away the cards it draws)
- The AI no longer throws away cards or creatures to pump an attacker unless it wins a fight or the game (Noose Constrictor, Fleshtaker)
- Teamwork: the AI taps only as many creatures as the cost needs, not all of them
- The AI stops paying life for pumps that do nothing (Desolation Prowler out of combat or against what can't target it)
- Flash creatures whose entering removes something (Rooftop Assassin) wait until there is a target
- The AI mulligans a hand whose lands make none of its spells' colors
- The AI doesn't promise a gift that adds nothing (a copy of a legendary creature, a counter the plain mode already does)

## Version 2026.11.02.0114 · November 2, 2026
### Fixes
- The AI counts its creature's own pump when blocking: Desolation Prowler now blocks and kills a bigger attacker by paying life for +2/+2
- The AI takes planeswalkers that make a creature every turn seriously: its removal goes at them instead of being held or spent on a token
- The AI sees what its cards' "when this enters, target ..." abilities do: in its forecast they were sometimes lost, so it held cards like Crude Bent Blade (an edict on entering) even when it needed the removal
- The AI aims its removal better: a creature that can't attack or block alone counts for less, and a creature that draws cards whenever your creatures hit counts as the engine it is

## Version 2026.11.02.0029 · November 2, 2026
### Fixes
- The AI pays the right amount of energy for Galvanic Discharge and Harnessed Lightning: what kills the target, keeping the rest (it was random: 1 damage on a 2/2, all 5 on a 1/1)
- The AI stops tapping its creatures into a Spacecraft that has already reached its last Station threshold
- "Up to one target" can mean none: the AI no longer aims such damage at its own creature when you have none (Pinnacle Kill-Ship), nor bounces its own token for nothing (Zephyr Sentinel)
- The AI no longer aims damage at itself when it is losing anyway (Boulder Dash sent 1 damage at its own face, or 2 at 2 life)
- The AI keeps an Oblivion Ring-style card (Makeshift Binding) until you have a creature to exile, instead of casting it into an empty board
- The AI casts its flash creatures: one waited for your turn even when its own turn had spent the mana, so it never came (Stormrider Spirit held for many turns)
- The AI blocks to survive a trampler: the damage a trampler pushes over a small blocker now counts, so it keeps enough blockers home and uses them
- The AI saddles its Mounts for the attack with creatures that lose nothing by it (it almost never saddled)
- The AI blocks a big attacker with three creatures when two can't kill it
- The AI keeps its blockers home when attacking would leave it dead to your trampler next turn (it put its weakest blocker in front of the trampler in its own forecast)

## Version 2026.11.01.2251 · November 1, 2026
### Added
- Villainous Wealth gets its own look: while it resolves and its caster casts the exiled cards, a ring of black smoke and mist with green and blue light closes round the table (thicker toward the edges), gold light glows up from below, and gold coins keep tumbling down behind the cards and out of the frame, most along the left and right borders, until it is done
- Foil cards from boosters shine: in draft packs, your picks and the deck building after a draft or sealed, a foil has a rainbow sheen sweeping across it now and then
### Fixes
- The AI no longer puts harmful auras on its own creatures: about 30 more (Cooped Up, Bitter Chill, Capture Sphere, World-Weary, Petrify, Kudzu and others) now go on your creatures, as they should
- Choosing a target at a table of four or more: the card you cast and its aiming arrow show fully below the banner (the card's top and the arrow's start were hidden behind it)

## Version 2026.11.01.2156 · November 1, 2026
### Fixes
- Brothers' War drafts no longer break: about every second draft crashed while the packs were made (three meld cards were listed under the wrong card numbers)
- Bots crew a Vehicle with just enough power instead of tapping every creature they have, don't crew one that came this turn, and attack with the Vehicle they crewed
- Bots read harmful auras and spells correctly instead of as buffs: Candy Grapple, Vayne's Treachery, Witness Protection, Prison Sentence, Charmed Sleep, Bubble Snare and others were held all game or put on their own creatures
- Bots keep a good card on top when a creature explores instead of always putting it into the graveyard
- Bots exploit only with a lesser creature to give and something for the payoff to hit, never their only blocker at low life or the exploiter itself
- Against "lose 3 life unless you sacrifice or discard" (Thornplate Intimidator, Tergrid's Lantern) bots take the life loss while they can spare it, and give a spare card before a permanent
- Bots no longer take Combustion Man's damage at low life, or for a creature that is already indestructible
- Bots take Academy Loremaster's extra card only when the {2} tax doesn't stop their spells, discard their hand to Moonveil Regent only with nothing worth keeping, venture into Lost Mine of Phandelver and pick dungeon rooms by what they do
- Bots attack with creatures their opponent can't block well instead of waiting, and block with lands that become creatures when that saves them
- Bots cast a fog (Holy Day, Fog) against a lethal attack
- Bots no longer cast "can't block" spells like Duel Tactics when they don't attack afterwards
- A bot that is dead on board with no way out lets the attack through instead of making pointless last plays
- Angel of Serenity's exile now checks each target like other targeted effects
- Dragon's Fire can be cast without a Dragon (the optional reveal stopped the spell)
- A Room cast as one door always enters with that door unlocked (some entered with both locked)
- Champions of the Shoal triggers only when it becomes tapped itself, not for every land tapped
- Teamwork spells cast with teamwork (Go Nuts!, Widow's Bite, Atlantis Attacks, HULK SMASH, Murdock's Crusade) and Pyrrhic Strike with its condition resolve both modes
- Reconfigure attaches only to another creature; Pestilent Cauldron's exile takes four cards from one graveyard; Bringer of the Last Gift sacrifices each creature once
- Bots choose a trigger's or a Saga's mode by what it does for them instead of always the first one
- Bots keep their removal and the lands their spells need when they discard, instead of judging cards by mana cost only
- Bots don't aim spells at a creature whose ward they can't pay, and treat a battle by who protects it
- Bots use their removal on the creature that is killing them: holding the last removal spell no longer looks better just because their blockers hold your other creatures, and a creature that kills them within a turn or two weighs much more
- Bots in multiplayer games judge the whole table: removal on any opponent's creature counts (not only on the first opponent's), attacks and blocks are played through against each opponent (a 5/5 no longer attacks into blockers that can double-block it), and an opponent already out of the game no longer makes them think they have won
- Bots discard the card they can't cast (a spell of a color none of their lands make) before a castable one
- Bots keep the lands open that their instants need: they pay in their own turn with other colors, so an answer like Kill Shot can still be cast in your attack
- Rend Flesh is a sorcery, as printed (it was an instant)
- Bots proliferate what helps them (their own good counters, your -1/-1 counters and poison), never their own poison, and count poison counters as a clock
- Draft bots build with what a card really costs: devoid Eldrazi by their cost's colors, hybrid symbols by either color, no cards needing {C} without colorless mana, a prototype's colors, a Room by its cheaper door, a modal card with a land back as half a land, and drafted snow basics instead of plain ones
### Changes
- The game starts with the Beca Games logo and an intro piece of its own; a click or a key skips the logo, the music plays on into the menu
- Commanders speak as they enter: The Ur-Dragon (with thunder rolling), Atraxa, Kelsien and Cloud each have three lines voiced by Ming, one at random each time
- New music composed for the game by Ming: ten pieces at the table, four more in the menu
- Draft and sealed boosters follow the real Play Booster collation of each set since Murders at Karlov Manor: special slots, bonus sheets (Breaking News, Mystical Archive, Through the Ages ...), Special Guests, foils and alternate printings
- Draft bots read signals by how deep each color runs and what wheels, build mana bases by Frank Karsten's source counts, and play three colors only with real fixing
- Limited deck building: cards whose every copy is in your deck leave the pool (basic lands stay)
- Spells with several targets that may pick the same one more than once show a gold badge with the count on each picked target

## Version 2026.11.01.1108 · November 1, 2026
### Fixes
- Bots now cast cards with hybrid mana like Deceit ({4}{U/B}{U/B}) for their full cost: they counted each hybrid symbol as two mana, so seven lands looked like too few and Deceit was only ever evoked or held
- Bots cast Wear Down and other gift spells whose promise needs a second target when there is only one (the promise was always made, so the spell could never be cast)
- Bots use artifact and enchantment removal (Wear Down, Naturalize) on the target there is instead of holding it all game for a better one that rarely comes
- Bots now see what Winter Moon, Winter Orb and similar locks cost them (the lands that stay tapped) and destroy them
- Bots keep instants for your turn when casting them in their own turn gains nothing: removal with no attack of their own coming, card draw like Opt, Nowhere to Run. They still cast removal before their own attack, at a planeswalker, or while you are tapped out
- Bots cast instant card draw like Opt at the end of your turn instead of holding it all game
- Bots no longer spend a shrink spell like Stab on an unblocked attacker it doesn't kill just to take a little damage off, unless the damage would be lethal or their life is low
- A creature returned from a graveyard to the battlefield now slides to its place on the table instead of flying into its owner's portrait first
- A discarded card lands on the graveyard and stays there: it no longer vanishes for a moment before the pile shows it
- Cancel skip works again: the game now stops at the very next step (also on an opponent's turn without stops there), and the cancel is repeated if the skip is still running
- Dividing your attacker's combat damage among blockers: the suggestion now kills the biggest blocker it can first, then the next
- Bots no longer flicker their own tokens (they never come back) or creatures that gain nothing from it: their own permanent only for an enters effect or to save it; Kykar makes a Spirit instead
- The end of a tournament: the last game's result leads back to the tournament page, and the winner celebration shows there, instead of both opening at once with different ways out
### Changes
- Sealed and draft deck building: your pool is the area at the top ("Your pool: 87 cards, 80 not in the deck"), the deck below; the pool no longer shows up as sideboard columns among the deck's
- Sideboarding between games of a Limited match: the sideboard is one column at the right edge, with a scrollbar when it is long
- Sealed and draft deck building gives the pool much more room: about half the screen (two rows of cards, drag the bar to change it), one row of filters above it, the statistics closed until you open them. The deck editor for your own decks keeps its layout
- Your own combat: after the attack, with nothing you could cast or activate, the attack, block and combat damage steps pass by themselves and the game goes on to your second main phase (not in Full control)
- No "Edit decks" button at draft and sealed tables: your saved decks don't play there, and the tournament deck changes in the sideboarding between games

## Version 2026.11.01.0238 · November 1, 2026
### Changes
- Smart stops (Settings > Gameplay, off by default): on opponents' turns the game stops only where you could act. Holding an instant, a flash card or an ability you can pay for, it stops at their end step and after they attack; otherwise their whole turn goes by (you are still asked when they cast something, and you still block). Your own turn stays as you set it
- Resolution preview (Settings > Gameplay, off by default): pointing at a spell or ability on the stack shows what it would do on this board, in up to four short lines beside the card ("Their Grizzly Bears dies", "You draw 2"). Hidden cards stay hidden (only counts), and choices made when it resolves are named, not guessed
- Mystery Booster and cube drafts: bots no longer read a few reprints from one set as that set's archetypes, and what fits their picks counts for more there, since the card numbers in a mix from everywhere are only general
- Etali, Primal Storm: when it attacks, the top card of each library now bursts out of a dark thundercloud crackling with red-gold lightning, hangs large and readable (one per player), then flies into exile
- Free casts (Villainous Wealth, Epic Experiment, cascade, discover, "Cast spell ...?", Etali): the cards are shown large, every castable one marked with a check; click a card to leave it out, then Cast N or Cast none. Lands and other cards that can't be cast are dimmed and labelled. With your own Etali the cards stay hanging under its storm for the choice
- 82 more commanders step out of their card art when they enter (334 in all): Etali, Talrand, Lyra Dawnbringer, Niv-Mizzet, Dragonlord Dromoka, Marchesa, Krenko Tin Street Kingpin and more
### Fixes
- Thoughtseize, Duress and similar now take the best card of your hand (they often took a weak one)
- Pithing Needle and other "choose a card name" effects name the card that hurts you most, not a random one
- Bots no longer pay for abilities that do nothing at the moment (Psychic Frog's flying with no attack, "when you attack this turn" on your turn)
- Flickerwisp and similar no longer exile your land (it came back untapped and set off your landfall)
- Bots keep Snakeskin Veil and other protection spells for a real threat instead of casting them for the counter
- Bots no longer tap a creature that is already tapped, or bounce a creature with haste that comes straight back
- The decision box no longer jumps between two spots from one question to the next when the layout edit mode (Ctrl+Alt+L) has moved it
- A sudden question ("You may discard a card", a choice, targets) no longer takes a click or F2 meant for the Pass button before it: for a moment after it appears its buttons wait. Incinerating Blast discarded a card that way, unasked
- Dividing damage among creatures: the - and + now sit under each card instead of over its power and toughness, and a badge on the card shows its power and toughness as they are now, with the damage it already has

## Version 2026.11.01.0035 · November 1, 2026
### Changes
- Bots think twice before evoking Solitude or Fury: giving up two cards is only worth it against a real threat (a big attacker, a fast clock, an engine), not a 2/1 when they are at 20 life
- Bots no longer tap a creature for mana when attacking with it is worth more than what the mana buys
- Bots pay life for a shockland or Soporific Springs to enter untapped only when the mana will likely be used, not just to keep a counterspell open
- Fewer clicks: with no mana you could use (the first turns, tapped out) and nothing free to respond with, the game passes for you at once: nobody can be bluffed then
- No more "Select attackers" when none of your creatures can attack: the step goes by without a click
- Multiplayer: another player's spell that targets only other players and their cards passes by without asking you, when you can't respond anyway
- "Play again" after a Quick Play game: the same deck against a new bot deck of the format, in one click
- Lethal warnings in combat: declaring blockers says "you die to this attack unless you block" (counting trample, double strike and poison), and declaring attackers says when the attack is lethal if they don't block
- "Why can't I play this?": hovering a card in your hand that you can't play says why (sorcery speed, not enough mana, a missing color, no legal target, a land already played)
- Keywords explained: the box beside a hovered card lists each keyword with a short reminder of what it does (flying, ward, offspring, gift and about 50 more), for cards in hand too
- Combat damage among several blockers is assigned for you when your attacker can kill all of them (the rest tramples over); when it can't, you choose, with the most kills already set up
- Hold Ctrl while casting a spell or using an ability to keep priority after it, to respond to it yourself (Full control still does this every time)
- Back out of a spell while casting it: Cancel (or Esc) now also works while choosing its required targets; the cast is undone, tapped lands untap, and your opponents never saw it
- Trigger order only when it matters: when several of your triggers happen at once and every order would end the same way (draw a card and gain life, say), they're ordered for you; when the order makes a difference, you're asked as before (Full control: always asked)
- "Remember this answer" on a trigger's question (explore's "put into the graveyard?", a "may", a mode or a number) when no further copy is waiting: the same answer every time for the rest of the game, until you press Stop at the marker beside the decision box
- At low life against a burn deck, bots no longer crack fetchlands on your turn
- Bots press a dominant board: against an opponent with few or no cards in hand they look a few turns ahead and attack when the race is theirs, even when it costs a trade. When your clock is faster they still hold back
- Modal spells ("Choose two"): the window says how many to choose, ticks the modes already chosen and how many are left; Cancel is a small button in its header instead of looking like one of the modes
- Optional costs answer with what they do: "Pay {1}{R}" or "Don't pay" for a kicker instead of Yes and No
- Choosing X shows the spell's total cost for that X as you count up or down
- Dividing damage among permanents and players (and your attacker's damage among its blockers): the targets show as their cards with - and + on each card; the number turns red once it's enough to kill that creature
- A big stack plays out faster: with four or more spells and abilities on it the animations run at 1.4 times the speed, with seven or more at 1.8; small stacks keep their full looks
- A turn timer at tables with other people (Settings > Gameplay, 1.5 minutes by default, or off): whoever holds the game up past it gets a rope; 30 seconds later the game passes for them (only plain passes and attack or block confirmations, never a real choice). Never in games against bots
- Two new house rules for tables: "Commander tax at most 6" (from the fourth cast on a commander costs its own cost plus {6}) and "Late-game card flow" (from turn 20 on, everyone may pay {3} and discard a land card to draw a card)
- With six or more lands out, a bot may keep its last land in hand as a bluff against you, so an empty-looking hand isn't a sure read. It still plays the land when the land does something, triggers landfall or the mana has a use
### Fixes
- Blocking: creatures attacking your planeswalker are no longer shown as attacking you; the attacked planeswalker's card shows under "Attacked" with the arrows of its attackers ending on it, each attacker is marked with the planeswalker it attacks, and the damage that gets through is counted for you and each planeswalker apart
- Abilities you use while being attacked (Soul Snare, Stalking Leonin, Guardian Archon): after you declare your blockers, the block view stays open with "Usable now" and a Done button, so you get the window before damage; clicking a usable card while declaring blockers declares them and uses it
- Imprinted cards (Soul Foundry, Chrome Mox, Isochron Scepter) peek out from under their permanent, like cards exiled with something
- After "Whole table", the "Zoom in" button sits in the middle of the table
- The decision box bottom right keeps one place and one size for every question; long questions and many buttons get smaller text instead of a bigger box, and the generic "Your decision" heading gives its line to the text
- The decision box no longer runs past the right edge of the screen with a long question, and no longer covers the Autopay, Auto-pass and Full control switches when it grows
- Dividing damage or counters among targets: the numbers line up in one column
- The card window's title shows the whole question ("Select target creature card from a graveyard") instead of cutting it off
- Bots cast fight spells with two targets again (Ancient Animus, Prey Upon and similar). Before, they never cast them, even in combat
- Bots no longer flash back a card that their own trigger is about to return to their hand
- Phelia, Exuberant Shepherd no longer exiles the planeswalker she is attacking: she blinks one of the bot's own creatures or a blocker instead
- Bots no longer cast "Flashback" when they have no mana left to use the flashback
- Hidden Lair and similar lands are played on the turn their colored mana is needed
- Planeswalkers no longer use a mana ability when the bot has nothing to spend the mana on (Chandra, Chill of Compliance)
- Bots no longer draw extra cards into your Orcish Bowmasters
- Bots no longer play a bounceland (Simic Growth Chamber, Dimir Aqueduct) as their first land, where it returned itself every turn
- A bot no longer keeps an opening hand whose only land is a bounceland: on its own it can only return itself
- Bots no longer cast Aetherize or Settle the Wreckage when nothing is attacking
- Bots cast The Last Ronin's Technique again (a rule meant for Aetherize had kept it in hand)
- Bots no longer cast Demonic Pact without a way to get rid of it or a win in sight, and never a second copy
- Bots expect a double block: no more lone attackers into two blockers that kill them together
- Bots no longer spend removal or counterspells on Bloodghast and other creatures that come straight back, unless the turn matters
- Bots no longer cast a second removal spell at a creature their first one already kills, or split damage only among their own creatures (Pyrokinesis)
- Bots no longer cast cantrips (Preordain, Gitaxian Probe) into your Orcish Bowmasters

## Version 2026.10.31.1439 · October 31, 2026
### New
- Sealed in Quick Play: Play → Quick Play → Limited → Sealed. Choose a set (or Chaos, Custom packs, a cube); six boosters are opened for you and for seven bots, you build a 40-card deck in 10 minutes (the rest of the pool is your sideboard), then three Swiss rounds (best of three) against the bots' decks, just like Quick Play's Draft.
### Changes
- Choices of several cards are made in one go: "any number" or "up to N" (Eerie Ultimatum, Genesis Wave, a library search for two lands, a discard of two) opens the card window as a multi-select: click cards to mark or unmark them, the bar under it counts them ("3 selected (any number)") and has Select all, Clear and one Confirm; cards that can't be added any more (a second card with the same name for Eerie Ultimatum, the limit reached) grey out. No more answering the same question once per card
- "Cast any number of them" (Villainous Wealth, Epic Experiment and similar): mark all the spells you want in one window; they are cast in the order you marked them (numbered on the cards), and you only answer each spell's own questions (its targets, modes)
- The draft bots draft by archetype: from 17Lands' game data they know, for every two-color pair of a set (and the common three-color ones in multicolor sets like Tarkir), how good each card is in that pair's decks and what its winning decks look like (creatures, instants and sorceries, curve, removal). They stay open for the first picks (strong mono-colored and colorless cards first, a gold card only when much stronger), read what keeps coming, settle into a pair step by step and then pick for it: a missing two-drop or removal spell counts more, the sixth five-drop less, and blue-red spells decks may run few creatures
- Draft bots splash only for strong cards and only with fixing (or a real bomb with three basic sources), use drafted dual lands, and play 16 lands with a very low curve, 18 with a very high one. A small bonus for shared creature types and spell payoffs (Bloomburrow's animals, prowess and magecraft)
- Draft bots know older sets too: for sets without 17Lands data (Theros, Innistrad, Return to Ravnica and over a hundred more) they rate cards by Forge's Limited pick orders instead of a rough estimate, so they no longer take sideboard cards early
- Sealed bots build from what their pool is best at instead of mostly blue-green: their colors now spread like real players' sealed decks
- Sealed: the bots (and the automatic deck for a player whose building time runs out) build from the six-booster pool the same way, a little slower: more removal and card advantage, bombs first, fewer two-drops
### Fixes
- Superior Spider-Man entering as a copy of a double-faced creature card (Boggart Trawler) no longer stops the game with an error.
- Bots no longer animate their creature lands (Den of the Bugbear, Creeping Tar Pit, Restless Reef) when they won't attack with them, and no longer pay the animation by tapping the land itself (it couldn't attack then); a creature land still comes alive for an attack that pays off
- Bots stop spending cards and mana on plays that do nothing: Sheoldred's Edict with no creature to hit (also not in answer to a creature spell, which isn't on the battlefield yet when the Edict resolves), activations that only looked good because of the spells cast after them (Barkform Harvester's graveyard ability, halflingcycling with no Halfling left), and flying, protection or animation until end of turn that nothing uses
- Bots no longer aim removal at a creature beside an untapped Mother of Runes or Giver of Runes (she protects it in answer and the removal fizzles): they wait until she is tapped
- Under your Voice of Victory bots no longer keep counterspells open for your turn (they can't cast them then): the mana goes into their own turn
- Bots keep their Food for when the life matters instead of eating it at 21 life
- Removal kept in hand stays worth something with no target yet: an edict counts as an answer, and a removal spell with nothing to hit is kept for the creature that will come (less so late, against an empty hand)
- Bots cast their creatures again when casting one sets off triggers first (Flickering Hound, Bark-Knuckle Boxer): they used to pass for turns with the creature in hand and all their mana open (Fateshaper Aspirant, Head of the Homestead)
- Bots count what a creature or mana source on the battlefield does from next turn on, so small creatures no longer stay in hand while the mana goes unused
- Bots cast Strategic Betrayal (it was never cast), and an edict now goes at an opponent's only creature instead of waiting for a better one
- Bots value extra turns (Time Walk, Time Warp) and hand attack (Thoughtseize, Duress) and cast them instead of holding them all game
- Bots equip Helm of the Host, on their best creature and before combat
- Under Voice of Victory or Teferi, Time Raveler bots cast their flash creatures and instants in their own turn instead of waiting for a turn where they can't
- Bots aim their beginning-of-combat buffs at a creature that attacks (Combat Professor), never shrink a creature with Symmetry Sage, and no longer aim Wildfire Howl's gift damage at themselves
- Bots no longer pay for a creature land's animation by tapping that land
- Bots promise a gift only when it adds something (Scrapshooter with nothing to destroy, Into the Flood Maw for a plain bounce)
- Arrogant Poet no longer pays 2 life for flying when nothing could block it
- Bots cast Multiply by Zero on your creatures (they only ever considered their own)
- Bots no longer sacrifice a big creature to Witch's Oven for nothing, and play their land drop instead of holding it
- Bots cast their creatures before spending all their mana on class levels and card draw
- Bots keep blockers home when hasty creatures can come back from your graveyard (Vengevine, Bloodghast)
- Bots choose X for Ajani's Anguish and similar "enters, deals X damage" cards to kill your best creature it can (it was cast for X=1), and keep it when X would be too small
- Bots no longer keep one-land hands (or two lands with one of the wrong color) unless they have several 1-drops to play
- Bots no longer give their double strike, lifelink or +1/+1 to your creatures (Practiced Offense, Mabel's Mettle)
- Mana Vault: bots no longer pay to untap it when it is already untapped
- Bots no longer cast creatures into your Oath of Druids
- Oildeep Gearhulk now takes your best card instead of nothing
- Bots no longer pay Phyrexian mana with life when that puts them into lethal range (Dismember, Mutagenic Growth)
- Bots no longer exile, bounce or blink their own creatures for nothing (Rise of Extus, Bury in Books, Clement, Skyskipper Duo), and weigh Resculpt's 4/4 before using it on yours
- Bots animate a creature land (or flash in a creature) to block when your attack would otherwise deal lethal damage
- Bots counter card-drawing engines like Phyrexian Arena when you tap out for them, and pump creatures like Dread Shade only after blockers are declared
- A finished library search no longer leaves a fan of face-down cards on the table (Kodama's Reach and other searches that put one card onto the battlefield and the other into your hand); the fan now always closes once the spell is done

## Version 2026.10.31.0134 · October 31, 2026
### New
- More Standard, Pioneer and Modern decks on the server: the weekly tournament lists collected over more weeks join the ones the server fetched itself (each with its cover picture).
### Changes
- Choosing a target: the spell or ability that chooses sits large in your half under the banner, and the aiming arrow comes out of it toward what you point at (it was a small card on the left with a fixed arrow).
### Fixes
- Targeting an attacking creature works again: a click on a tapped (sideways) creature inside a player's panel went to the player (Burst Lightning at the face instead of the attacker).
- "All attack": while you choose whom each creature attacks, all of your attackers stay in the attack view (only the one being asked showed, the others came back afterwards).
- Mana that may only be spent on some spells (Maelstrom of the Spirit Dragon: any color, for a Dragon or an Omen) no longer makes other spells light up as castable.

## Version 2026.10.31.0047 · October 31, 2026
### New
- 80 more commander cut-outs for the commander entrance (Kaalia of the Vast, Ghalta, Breya, Chishiro, Inquisitor Greyfax, Davros, Lathliss and more): 252 commanders now enter as their cut-out figure.
- Bots sideboard between the games of a best of 3: from what you showed in the last game they bring in answers (artifact, enchantment or graveyard hate, sweepers against wide boards, counterspells against spell-heavy decks, answers to flyers) for cards that do nothing against you, one for one and at most five, never lands
- Pump spells have a look: when Giant Growth or another "+N/+N until end of turn" spell resolves, every creature it grew gets a ring and rising wisps in the spell's colors and a "+3/+3" label, and the spell stays a moment on the stack (yours too) so you can see what happened
- Replays show how the bots saw the game ("AI view" next to the replay controls): every player's standing at each bot decision, from far behind to far ahead, and red marks where a bot expected much more of its move than it then had: pointed at, what it expected and did; clicked, the replay jumps there
- 19 more menu wallpapers (official Magic wallpapers: Kruphix, Atraxa, Modern Horizons in 4K, Aether Revolt, Amonkhet and more), cropped clear of their logos
- 40 more commanders enter the table with their cut-out figure (Galadriel, Morophon, The Mimeoplasm, Atarka, Kadena, Oloro, Saheeli and more): 172 now
- Cards in your hand that cost less (or more) right now show it when you point at them: "now {1}{U}" next to the printed cost, green when cheaper (Eddymurk Crab, affinity, convoke-free reductions, Thalia's tax ...)
- Quick Play: choose the match length, Bo1, Bo3 or Bo5 (Bo1 unless you pick another; your choice is remembered). Tables can be created as best of 5 too
- Day and night have a look: when it becomes day (the first time too) or night, a small sun with turning rays or a crescent moon with twinkling stars rises out of your condition box on soft wisps, glows and settles back in, where "☀ Day" or "☾ Night" stays
- "Same for all" for repeated triggers: when more copies of the same trigger are coming (ten tokens' death triggers, Blood Artist for each creature of a wipe), a switch "Same for all copies (N more)" sits by the question; ticked, your answer goes for every further copy: yes or no, the mode or choice, the number, and the same target while it is still legal (when it isn't, you are asked again). It lasts until the stack is empty or the turn ends; a "Same for all" marker by the decision box shows it, with Stop to be asked again. The order of triggers: copies of the same trigger are one tile ("×5") and stay together, and "Same for all" keeps that order whenever those triggers come again this turn

### Changes
- Pump spells ("+N/+N until end of turn") show in the small stack, so the large stack window no longer covers the creature their look plays on.
- Evolving Wilds and other lands that sacrifice themselves to fetch a land make a soft, low knock on wood instead of the creak that sounded like a door
- Choosing cards from several graveyards ("exile up to two target cards from graveyards" ...): the window shows each graveyard on its own rows under a heading, "Your graveyard" first, then each opponent's
- A wave of damage from the same card's triggers (several Vinelashers' landfall) plays quickly: the hits overlap instead of one after another
- Bot personalities no longer change how bots play (all play the same base logic while it is being tuned); they still shape how bots draft
- Bots at a table of three or more attack for lethal with only the creatures the kill needs (with a little margin) and keep the rest home for the players still in the game
- A wave of end-step removals from the same card ("sacrifice those tokens", "exile those tokens" for each token) plays quickly: the looks overlap instead of one after another
- Bots know a short library is a clock: below 10 cards it counts as a danger that grows with each card less, for them and for you. They don't draw themselves out, and mill against a nearly empty library (or Doomsday Excruciator leaving six cards each) is worth something to them
- Extra costs you can't pay aren't asked any more: offspring, kicker, buyback, squad and the like are only offered when your mana covers them on top of the spell (with convoke, delve, improvise or assist you're still asked)
- After a Quick Play game, "Back to the menu" opens the deck choice of the format you just played (the next game is one click away) instead of the main menu
- Explore asks short and clear: "Explore - Put into the graveyard?", the revealed card on the right in a frame of green, sparkling leaves, the answers "Into the graveyard" and "Keep on top"
- The weekly tournament decks (Standard, Pioneer, Modern) build up from week to week instead of being replaced: older lists stay while they are legal, and go to an archive only when a new set or a ban makes them illegal (or when there are more than 64)
- Bots cast creatures that don't change the fight after combat, in their second main phase: you don't see them before you block, and their open mana could be a trick
- Bots with a landfall creature crack their fetchland during combat, after blocks: the pump comes as a surprise
- Bots play the land that lets them cast the most of their hand (the right color for the double-white creature, not just any land)
- Bots race when they have to: against a flyer (or an unblockable creature) none of theirs can block, they attack instead of keeping creatures home that stop nothing; the fewer turns they have left, the harder they push; with two turns or less left, losing creatures in the attack hardly counts any more
- Bots weigh combat tricks and counterspells by how likely you hold them and what they gain if it works, not all-or-nothing: closer to death they take more risks, ahead on cards they trade into your counters
- Bots ahead on cards cast into your open counter mana when the trade is fair (their spell costs at most 2 more than your counter, up to 4 when a counter in your hand is unlikely): it spends your answers, and they have more cards
- Bots look for lethal before combat: a spell or ability that makes the attack lethal (a pump, a second copy with a trigger ...) is cast first; with two copies of a legend they keep the one that can attack
- A wave of the same trigger (Blood Artist for every creature of a wipe) goes on the stack in one quick run: the first one shows, the rest follow at once with their animations overlapping
- Declaring attackers: All attack, Done; once attackers are picked: Done, Undo, Reset, All attack; declaring blockers: Done, Undo, Reset. Done stays first when Undo and Reset appear (they used to push it away from under the mouse), in the zoom's banner too; Space still presses Done
- Bots think combat through in duels: before attacking they play out your likely blocks, the trades, the damage and your counter-attack next turn, so they swarm past too few blockers and keep a blocker home when the race is lost; when blocking they double-block a big attacker, don't block into first strike, take a hit at high life instead of throwing a creature away, and count their own attack next turn (your attackers are still tapped). What their attack triggers do counts too (Hired Claw's pings pumping everyone through Master of Barbs, battle cry ...): an all-out attack that only becomes lethal once the triggers resolve is seen as lethal

- The black removal beams (Doom Blade and other black/purple kills) leave a narrow trail of smoke instead of a wide wall that hid the table
- Questions are easier to see: the decision box names the card that asks (its name as the headline, its picture beside the question) or the step ("Declare attackers", "Declare blockers") instead of "Your decision", in larger, bolder text; choosing a target, the banner in the middle of the table leads with the exact task ("Select target creature") instead of "Choose a target", larger, with the card's text beside it

### Fixes
- The dice roll for the first turn no longer shows menus or the last game's result window behind it (the next game of a match kept the old game-over window until the first question).
- Disturb cards (Baithook Angler, Galedrifter) that are discarded, milled or countered as their front face go to the graveyard, where you can cast them with disturb; they were exiled as if their spirit side had died. A card cast with disturb is still exiled when it leaves
- Choosing attackers: a click that misses (your own land below a stack of creatures, any card that can't be attacked) is ignored; it used to be sent as the attack's target and your selected creatures dropped out. A click on an opponent's creature now counts as attacking that player
- A long opponent turn no longer rushes by: the "many effects at once" skip now starts only when effects really pour in (an endless loop), not when a busy bot turn backs up the table
- Bots block with Hornet's Nest and other creatures that make something from the damage they take, instead of letting the attacker through
- Bots keep their combat tricks for winning a fight: a pump ("+2/+2 until end of turn") on an attacker waits for your blocks, and one on an unblocked attacker that would only add damage stays in hand, unless the damage is lethal, clearly speeds up their clock, or their deck gains from the cast (prowess, heroic, a card drawn, a counter)
- Bots no longer keep creatures home that can't block (Vengeful Strangler, Vampire Interloper) as if they defended; and when even all their blockers home wouldn't survive your next attack, they attack instead of holding everything back
- Bots use removal on artifacts and other permanents whose text reads "it deals 3 damage to target creature" (Silver Bolt): they aimed it only at their own creatures (and once killed their own) and sat on two of them while your flyers killed them
- "Exile up to two target cards from a single graveyard" (Arashin Sunshield) could take cards from two graveyards when a bot chose: now one graveyard only
- Bots don't crack a fetchland after combat for life when every color they need is already there
- Bots don't use "until end of turn" abilities on creatures that can't use them (Mother of Runes protecting in its own turn, flying for a summoning-sick creature, pumps into an exile spell), don't move equipment twice in a turn, and don't strip hexproof that isn't there
- Bots keep Mother of Runes and Giver of Runes home instead of attacking for 1, and protect against your removal with the right color (Path to Exile fizzles)
- Bots don't spend removal on an equipment with no creature to carry it
- Bots keep an instant bounce (Petty Theft) for your turn unless it clears the way for their attack, and don't draw into a full hand at instant speed in their own turn
- Bots evoke Solitude instead of holding it until it is discarded to hand size
- Bots play the untapped land when it lets them cast something this turn (turn-1 Birds) and the tapped land on a turn they can't use the mana
- Chrome Mox: bots imprint their least needed card and play the Mox when it casts their next spell
- Bots think of the flash creatures your deck may hold when they attack into your open mana: how likely you hold one and can pay for it, what it would do to the attack, and what the attack gains if you don't
- Bots value being the monarch and having the initiative (about a card a turn): they take it from you and protect it
- Bots press an opponent stuck on lands instead of waiting
- Tutors that put a card into the hand fetch what the bot can cast soon, not its most expensive card
- Bots attack your planeswalkers only when that's worth more than the damage at you: no more attacks at Jace tokens while racing, never with lethal at you
- Bots judge "you may" costs: no removing the last counter of a creature, no discarding a card they need for a small effect, no sacrifice for an edict when you have no creature; and a choice between modes no longer destroys their own permanent
- Bots block an attacker with their creatures instead of spending removal on it when the block does the job
- Bots see an all-in attack through menace as lethal: they expect you to double-block a menace creature and to block in the way that saves you
- Bots cast a permanent with "when it enters, you may pay {2}" only when they have the mana for that too (Lich's Relic)
- Bots use the minus abilities of planeswalker tokens (Jace: surveil, draw) instead of letting them die with their loyalty
- Scry and surveil: bots keep the cards they need (the land for their stuck spells) and put away only what they don't
- Bots cast X spells that have no target (Walking Ballista, Green Sun's Zenith, Nature's Rhythm): they were never even considered and stayed in hand all game
- Bots never crack a fetchland at 1 life (it lost them the game), and don't pay life for a fetch they don't need when your next attack could then kill them
- Bots pay with lands that cost no life first: Ancient Tomb or Horizon Canopy only when the other lands don't cover the cost
- Bots fetch the land color their hand is waiting for (a search for a basic land: the Island for the blue cards in hand, not a third Swamp)
- Bots aim graveyard hate at your graveyard (Soul-Shackled Zombie exiles your creature card and drains you, not the bot's own sorcery)
- Bots put "whenever you attack" buffs (Battlesong Berserker's +1/+0 and menace) on a creature that is actually attacking
- Bots know a creature that dies and comes back bigger (Infernal Vessel, persist, undying) is no real kill: they don't trade into it, and block happily with their own
- Bots value cards they can't cast for lack of a color at half, so a color source (Heraldic Banner, a dual land) that unlocks them is played
- Endure: bots take the Spirit token when the creature would die in the fight even with the counters
- Bots keep their flash creatures (Ambush Viper, Bounding Wolf) for your turn: they come in as a surprise blocker or at your end step instead of in the bot's own main phase
- Bots know your creature that stays tapped (Stitched Mangler's "doesn't untap", stun counters) can't attack them next turn: they attack freely instead of keeping a guard home
- Bots no longer treat "+3/+3 until end of turn" as a bigger creature for good: they don't cast Overrun or a pump ability without an attack to use it, or pump instead of casting creatures; in a fight, tricks still count
- Bots no longer skip an attack they planned when they see themselves as the slower deck: a rule that keeps blockers home overrode the combat planning whenever both agreed (two huge Chocobos stayed home from a lethal attack)
- Bots count the cards your creature holds of theirs (Deep-Cavern Bat, Banisher Priest: exiled until it leaves): removal goes at the holder and gets the card back, instead of at a bigger creature beside it
- Bots keep a trick that only lasts the turn (Bladebrand's deathtouch) for a fight it wins, instead of casting it on a creature that stays home just for the card
- Bots cast a creature whose enters trigger needs the combat ("if an opponent lost life this turn": Bloodtithe Collector; raid) after their attack, not before it
- Bots weigh your evasive attackers by the clock they put on them: a flyer that kills them in two turns counts far more than one that needs ten, so answering it comes before drawing cards
- Autopay keeps the colors your hand still needs: with black spells in hand, the generic part of a cost is paid with an Island rather than a Swamp
- Bots cast a buff on their own creature (Honor's +1/+1 counter, an Aura) before combat when it makes a better attack, instead of skipping the attack and casting it after
- Bots keep removal that gives you a card unless the creature attacks (Prophesied End: "if it wasn't attacking, its controller draws a card") for your attack or your end step, instead of firing it in their own turn at a creature that stays home
- Bots no longer spend removal on a small creature your permanents bring right back (Moseo, Vein's New Dean returning it at your end step); they go for what stays dead, or keep the removal
- A game could freeze for good when Superior Spider-Man entered as a copy of another Superior Spider-Man in a graveyard (the copy's own "enter as a copy" kept applying); it now enters normally, and the game stops any such endless chain of replacements by itself. The same safety stop now covers the other places a game could loop forever (state-based actions and triggers feeding each other, control or ability effects that keep changing each other)
- When very many effects arrive at once (a loop the game stopped, a huge wave), the table skips their animations and shows the result right away instead of playing them one by one for minutes
- Abilities with "up to one target" no longer ask you to choose when nothing can be targeted (Moseo, Vein's New Dean's end step return with no small enough creature card in your graveyard): they just resolve
- Bots could block nothing at all against an attacker that can't be blocked by more than one creature (they kept planning a double block the game refused); they now block within the attacker's limits
- Best of 3/5: in the second and later games, cards your opponent had shown in an earlier game appeared as known cards in their hand (their draws were visible to you). What you saw now counts only for the game you saw it in
- Draft and sealed tables are a full pod of 8 (you and seven bots) with 3 Swiss rounds: the create screen showed eight seats, but the table was made with four, and the tournament ended after two rounds
- "Counter target spell unless its controller pays {2}" (It'll Quench Ya!) asks you again instead of answering No for you
- Weekly tournament decks kept from earlier weeks showed no picture on their tiles: they now show their main card
- A creature bounced back to a hand no longer shows the card it had exiled under it (Deep-Cavern Bat); a card that goes to a hand from where everyone saw it (the Bat's exiled card going back, a bounced creature) shows as known in that hand
- Bots cast X spells with the X they planned: the X never reached the spell's effect, so every X spell they chose did nothing for its X (Traumatic Critique cast for 0)
- Bots don't attack into a blocker protected from their creature (a blue Haughty Djinn into Akroma, Angel of Fury)
- Bots with Dawnbreak Reclaimer only return the creatures when their own is worth at least the opponent's (they gave Akroma, Velomachus and Seedborn Muse back to their opponents for nothing)
- Bots use more mechanics properly: evoke and other alternative costs (they chose one at random when casting, so an evoked Mulldrifter often failed), multikicker (Everflowing Chalice came with no counters), crew (they now crew vehicles at the beginning of combat with their summoning-sick or weakest creatures), suspend (never used before), dash (cast for dash in their first main phase: it attacks with haste), buyback (paid when the mana is there), foretell (with spare mana after combat)
- Bots aim removal declared as a "benefit" in the card code at your side, not their own (Prismatic Ending, Play with Fire, Dire Tactics, Amphin Mutineer, Excavation Technique and more: they went at the bots' own permanents, and yours weren't even considered). Mill goes at you, unless the bot's deck plays from its graveyard: then it mills itself
- Damage a bot aims outside its planning (a cascaded or free spell, a trigger) goes at a creature it kills rather than your face, at you when it's lethal; if it must hit its own side, the cheapest thing (a cascaded Lightning Bolt went at the face with a creature it would have killed beside)
- Bots pump their unblocked attackers after blocks (Mirror Entity, firebreathing, "+N/+0 until end of turn") when it adds damage, and use spare mana at the end of your turn on their abilities that improve their position (drawing, damage, creatures back from the graveyard ...); before, those abilities were hardly ever used
- Bots cast spells with a "pay mana or sacrifice" cost (Deadly Precision: pay {4} or sacrifice an artifact or creature): they always chose the mana, even without it, and the spell was never cast; now they sacrifice when the mana isn't there
- Cards with their own discard look (Faithless Looting, Brainstorm, Frantic Search) no longer also play the plain discard toss: it looked like the cards were discarded twice
- Bots pick better cards to cast for free (Uldaros Theorix and the like): not a second copy of a legend they control (the legend rule took it at once) and not a card whose effect needs mana spent on it (Deceit and the other incarnations do nothing for free); the most valuable of the rest first
- Bots no longer fail to cast a creature over an optional cost they can't afford ("Pay {2} for offspring?"): Iridescent Vinelasher's cast failed, and with it their land was played after the spell instead of before
- Bots see the attack coming at them: what your creatures would deal past their blockers next turn counts against them, more the lower their life. At low life against fliers they cast a creature that can block them instead of a bigger one that can't
- Bots don't evoke a creature for an effect that does nothing (Deceit's discard into an empty hand): they thought the evoked creature stayed on the battlefield
- Bots don't cast removal whose only target is their own creature (Firebending Lesson at their own Great Hall while your creature was still on the stack)
- Pumps from casting spells (prowess, Great Hall of the Biblioplex, Kiln Fiend) count for bots only when that creature attacks or blocks this turn: no more Abandon Attachments for nothing
- Bots choose colors on purpose (Room of Refuge and other "choose a color" lands): the color their hand and deck need most against the sources they have, not a random one (a Golgari bot named Blue with black cards stuck in hand); against you (protection, detriments) your most common color
- Bots cast their creatures instead of warping them for a small effect: a warped creature is exiled at the end step, so it now counts as a card to cast again later, not as a creature on the board (Haliya was warped for 1 life turn after turn while the 1-drop beside it stayed in hand). Warping still happens when its effect or a hasty attack pays off
- Bots aim temporary -X/-X at creatures it kills (Nowhere to Run's -3/-3 went at a 7/6 beside four creatures it would have killed) or at creatures in combat; with nothing to kill they keep it
- Bots don't burn their own creatures for a prowess trigger: a spell whose first line is a benefit (Impractical Joke: "damage can't be prevented this turn") counted its damage as good for the target, so they aimed it at their own side (an Elusive Otter died for Slickshot Show-Off's +2/+0)
- Bots play their shocklands tapped when they don't need the mana right away: they always paid the 2 life, so playing one looked bad and they kept them in hand (at 4 life a bot sat on three lands with Blood Crypt and Overgrown Tomb in hand). They pay only when the untapped land lets them cast a spell that turn and their life can spare it
- Bots don't throw away spells to pay a "discard a card" cost for a small gain (Iron-Shield Elf discarded a second Elf to grow Moonshadow by one counter and tapped itself out of the attack). They discard a spare land (six or more lands) or a card made for the graveyard (flashback, escape, madness ...) freely; a real spell only to save a creature from your removal or from dying in combat
- Bots hold up their counterspells and instant removal: an answer in hand counts as insurance only with the mana open to cast it (instant removal only while you have a creature worth answering, and less in the first turns, when developing matters more), worth more the more cards you hold, the lower their life and the further ahead they are on the board (the further ahead, the more they value the answers in their hand at all: a lead is lost to one big spell). A bot far ahead no longer taps out to copy a 2/2 with Three Steps Ahead while holding two counters, and loses to the drain spell it could have countered. At high life they still develop their board
- Bots keep their land drops coming: when they must discard, a land they still need (up to what their hand needs, four to six lands) is the last card to go, not the first, and a cheap spell goes before an expensive one (a bot discarded its third land to Bitter Triumph with two 3-drops, a 4-drop and Duress in hand, and sat on two lands for five turns). With "discard a card or pay 3 life" they pay the life while they have plenty
- Bots play the land that casts their spells: a land whose colored mana is only for some spells (Maelstrom of the Spirit Dragon: Dragons) no longer counts as paying the others (it was played over Sacred Foundry and the 1-drop stayed in hand)
- Bots decline a free cast that could only hit their own side (Chandra, Torch of Defiance exiled Firebending Lesson with no creature of yours around: it hit their own token instead of Chandra dealing you 2)
- Bots pay "tap an untapped creature you control" costs (Springleaf Drum) with their summoning-sick and weakest creatures, not with the creature that was about to attack (a Quantum Riddler stayed home against an empty board)
- Bots choose "discard a creature card instead of discarding two cards" (Winternight Stories, Thirst for Identity) when that one card is the smaller loss; before, they always discarded two
- Bots give flying and other keywords from their own effects to their own creatures (Stratosoarer's "target creature gains flying" went at your creature, and they even paid your ward for it)
- Bots aim lockdown Auras (Blossombind, Pacifism-like) at your biggest threat, not a 1/1 token: a locked-down creature now counts as hardly a creature
- Bots use spare mana to equip their unattached Equipment in their second main phase (a second Stalactite Dagger stayed unequipped)
- Bots see the counter-attack coming when you can give your creatures flying (Hovel Hurler): they no longer send their only flying blockers in
- Bots never aim the damage part of a spell at their own creature or themselves while another target exists (Jeskai Revelation's 4 damage hit their own Geist)
- Bots rummage and loot only when it pays (the average card they would draw is worth more than the one they throw away), and they keep the cards that are good against you: a bot rummaged every turn with Flamecache Gecko and threw away Sunspine Lynx ("players can't gain life") against a lifegain deck
- Bots judge the board more fairly: your lands counted less for them than their own, so every bot thought itself about a card and a half better off than it was
- Bots don't tap their attackers to pay for spells before combat when the mana is there (harmonize tapped a 5/5 with six lands open against an empty board), and they value the attack still to come
- Bots no longer bounce their own lethal attacker: Nurturing Pixie returned a 6/7 Aang to hand with you at 6 and nothing to block. Their own-bounce effects take a permanent that isn't about to attack, the cheapest first
- Bots finish you with divided damage: with you at 2 life, Twin Bolt goes 2 at your face instead of 1 at your creature and 1 at their own; a share of their damage never goes at their own side while there is another split
- A bot's attacker blocked by several creatures puts its damage where it kills the most valuable of them (a 4/3 blocked by a 4/5 and a 6/4 put all 4 into the 4/5 and killed nothing; now the 6/4 dies)
- Bots keep their combat tricks and protection spells for combat or for your removal (Giant Growth, Snakeskin Veil, Fleeting Flight were cast in their main phase with nothing to answer), team pumps too (Lorehold Charm's "creatures you control get +2/+1" in the main phase, then no attack)
- Bots attack before they sacrifice: a spell that costs a creature (Arbiter of Woe) is cast after combat when that creature could attack first
- Bots attack with creatures that return from the graveyard by themselves (Bloodghast): it can't block, so staying home did nothing, and its death in a block costs nothing
- The zoomed views (attack, block, targets) show the creatures in the same order as the table (two of the same name could swap places)
- Bots play their land before their spell (with the third land they kick their kicker spells instead of casting them plain and playing the land after)
- Bots use their Map, Clue and Food tokens: with spare mana at the end of their turn they explore, draw or gain life instead of keeping the tokens around
- Bots don't hold their creatures back for fear of a counterspell that can't hit them (Spell Pierce only counters noncreature spells), and never while your creatures are about to kill them
- Bots don't cast a second copy of a legend they already have (the legend rule took it straight away)
- Bots play their lands: a land kept in hand counted almost as much as one on the table (a shockland's 2 life made playing it look bad), so bots sat on one or two lands and discarded the rest
- Bots don't trade their creatures with Mobilize tokens (and other tokens sacrificed at end of turn): they take the damage when it's cheaper
- Bots keep their burn for the turn their prowess creatures can attack (they fired it at your face to pump a creature that couldn't attack); for lethal they still burn you
- Bots' 1-damage pings go where they kill something on a crowded table (the targets they could kill were dropped from their options)
- Bots in big Commander games no longer skip whole turns late in the game: their thinking ran the server out of memory (it now stops in time and plays the best it found, and thinks a bit less the more cards are in the game)
- Targets during your attack: a spell or ability with "any target" (Burst Lightning) cast while declaring attackers aimed at the player when you clicked their creature; it now goes where you click
- Clicking an Aura or Equipment on a creature while choosing a target aims at the creature (when the Aura itself can't be targeted)
- Bots keep burn for your creatures instead of throwing it at your face: damage at a player only when it is lethal, takes a turn off their clock (three turns or less), or the deck is built on it (burn, prowess, "whenever you cast"); instants wait until after combat, when a creature the fight left damaged may die to them
- Bots cast their landfall permanents before the land and the fetchland (Sazh's Chocobo came after the Fabled Passage and its land, and missed both counters)
- Bots airbend your creatures, not their own (Airbender Ascension, Aang ...): airbending counted as a benefit for its target, so they exiled their own creature and had to pay to cast it again. Their own creature only for a strong enters effect, and only on a quiet board: it always costs tempo
- The server could run out of memory in big Commander games (and the game was lost): a bot thinking about a triggered ability with many possible targets copied the whole game once for every combination of targets (over a thousand copies on a crowded table). It now tries only its few best targets
- Bots think about the targets that matter: of all the possible targets they consider the 8 most relevant (by threat and value, on the side the effect is meant for: your permanents for removal, theirs for a boost), not 18 picked at random; less memory and time, more of it for the moves that count
- Bots could never use an ability that costs mana and taps its own land (Jund Panorama and the other Panoramas, many utility lands): they paid the mana with that same land, then couldn't tap it. They now also crack their fetchlands with spare mana in their second main phase for the colors their hand needs (held only for a landfall creature still to come)
- Taking damage sometimes showed as a heal first (green + on your life and avatar) and then as damage again; the total was right, now the display is too
- Sideboarding in a constructed match shows the match's format (it said "Limited (drafted deck)" and the limited deck rules)
- Bots' mulligans: after a mulligan they put their most expensive spells on the bottom, not a land (a two-land hand became a one-land hand and the bot never got going), and they judge a hand by what it will be after the bottom; a two-land seven with nothing to cast early is sent back
- Warp cards: casting one asks again whether to cast it normally or with Warp (with Autopay on it was answered for you, often with Warp)
- Bots use every mode of their charms and other modal spells: a mode aimed at your creatures (Prismari Charm's bounce) was never considered when the spell's first mode is a good one for them (draw a card)
- Choosing a creature type (Cavern of Souls, Kindred cards): the quick picks are back, the types on the table and the three most common in your deck on top
- Autopay with Cavern of Souls: a creature spell of the chosen type gets Cavern's colored mana (it was tapped for colorless); for other spells it only pays generic mana
- Bots with counterspells use them: on your turn they only thought about spells aimed at them, so a creature you cast was never countered (blue decks kept their counters all game)
- Best of 3/5: the Victory/Defeat window no longer stays over the sideboarding screen (it sat on top and took every click); it shows a moment, then makes way
- Quick Play after a game: picking a format opened nothing anymore (the deck window was cleared away with the game); it opens again
- Bots hold a flash protection like Shardmage's Rescue (hexproof only the turn it enters) for your removal and cast it in response, so your spell or enters trigger fizzles; they no longer put it on a creature in their own main phase with nothing to answer (then lost it with its Auras to your removal next turn). Weighed by how likely your deck holds targeted removal against what the cast gains now; with nothing coming it goes on at your end step for its lasting +1/+1

## Version 2026.10.29.0829 · October 29, 2026
### Changes
- Bots cast their cheap discard and draw spells (Pilfer, cantrips) instead of holding them: a spell in hand counts for less than a creature, since it's only worth something once cast

### Fixes
- Boarded Window: a game no longer breaks off when a creature attacking a planeswalker kills it
- Bots with two Khans Devotees no longer lose their turn's thinking (each Devotee tried to pay the other's {1})

## Version 2026.10.28.2324 · October 28, 2026
### New
- 70 more commanders enter as cut-out figures, among them Kenrith, Korvold, Niv-Mizzet, Parun, Yawgmoth, The Gitrog Monster, Najeela, Lord of the Nazgûl, Éowyn, Frodo, Aragorn, Vivi, Terra, Celes, Kratos, Ezio, Jin Sakai, Ulalek, Ygra and Zurgo Stormrender (132 in all)
- Copies on the table are marked: a small tag at the bottom of the card, "Clone · copy" for a card copying something (the name is the real card's) and "token copy" for a token copy (Reflections of Littjara, Cackling Counterpart ...)
- Opening a deck in the deck builder shows "Opening <deck>…" at once, so you know it's working while a big deck loads
- Tables show each seat's deck over its chair before the game starts (as soon as the player has chosen one)
- Choosing which replacement effect applies first (Hardened Scales or Kami for each of many triggers): "Same order for the rest of this game", on by default: one click for all of them

### Changes
- Bots value cards in hand: on a calm board they draw cards and make you discard rather than chip in two damage; in a race they go for the race; flashback and other graveyard cards count as resources (theirs are kept, yours get exiled first)
- Bots don't flood the board into a likely Wrath when already far ahead, kick their kicker spells when they can pay for it and wait a turn for the kicked or overloaded version when nothing presses; delve exiles useless cards first
- Bots no longer peek: when they think ahead they don't know your hand or the order of any library. They know which cards your deck can hold and plan around those, and still remember cards they have seen (revealed, looked at)
- Chaos drafts open complete sets only (143, back to Fallen Empires): no more sets XMage only partly has, like Alpha with its ante cards missing, or cards that only work in the draft itself (Conspiracy)

### Fixes
- Opening a big deck no longer loads all its card pictures in one go: a few each frame (the deck builder stays responsive, and less memory is taken at once; a likely cause of a crash on opening a deck), and fewer pictures are kept in memory (200, ~600 MB, was 400)
- The program's log file is written as it goes, so after a crash it shows what happened (it was empty: the log was only written out on errors)
- Mulligan window: the line at the top now says it is the cost of mulliganing again ("If you mulligan again: a new 7, and when you keep, 1 card goes on the bottom"), and in Commander that your free mulligan doesn't count; what keeping costs stays on the Keep button
- Twinblade Geist: casting it with disturb works (it had no creature to enchant); a bot with it in the graveyard no longer stops casting spells for the rest of the game
- Bots with a Khans Devotee (Abzan, Jeskai, Mardu, Sultai, Temur) no longer skip their main phase
- Bots no longer pass their turn when a board offers too many options to think through
- Forecast cards (Dissension) can be used again: the game now stops in your upkeep while you hold one you can use (it passed your upkeep unless you had set a stop there)
- Best of three: the match screen shows the real score (a 2-1 showed as 2-0), and the player who lost the match is no longer told the next game is coming
- Deck builder: cards with accents in their names (Tale of Tinúviel, Lórien Revealed, Éowyn ...) no longer show as "Not in XMage"; they always played in games
- Mausoleum Turnkey: the opponent now chooses from the Turnkey player's graveyard (they were shown their own, so nothing ever came back)
- Bots name a creature type their own deck plays (Cavern of Souls, Coat of Arms ...); they picked a random one, and a Cavern on "Cow" made its mana useless

## Version 2026.10.28.1624 · October 28, 2026
### New
- A mouse cursor in the game's style: six painted pointers to choose from in Profile → Look → Mouse cursor (aged gold by default, or your system's cursor), sharp at every resolution
- 22 more commanders enter as cut-out figures: Fire Lord Azula, Flubs, Gishath, Glarb, Henzie, Kinnan, Rograkh, Sauron, Sephiroth (One-Winged Angel), Shadow the Hedgehog, Stella Lee, Teval, The Prismatic Bridge, The Wise Mothman, Thrasios, Toph, Tymna, Wilhelt, Winota, Y'shtola, Yuriko and Zhulodok
### Changes
- Bots think further ahead: they see what a creature can still reach this turn (a landfall creature with fetchlands gets blocked), aim removal at real threats (engines, lords) rather than the biggest body, keep their only removal spell for a target worth it (unless the pressure is on), and don't spend it on a creature their blockers already hold. They know their role in a duel: the faster side presses and attacks into even trades, the slower one stops racing and keeps its blockers home. They know your deck list like a player after registration (from game 2 your sideboard too): removal waits while bigger threats can still come, and the side with fewer big threats left plays to win early; with your mana open they play around the combat tricks, counterspells and instant removal your list holds (a cheaper spell first, the big threat once you tap out; no Aura into open removal mana). And they remember what hurt them: the creature that beat them in game 1 is the first target in game 2
- The mulligan is one window from start to finish: your hand big over the dimmed table, the opponents' decisions under the title, Mulligan and Keep below. A new hand just replaces the cards in it: no second Keep/Mulligan box (duels showed one) and no flicker between hands
- Decisions are never held by animations: when the game asks you something it opens at once. A card's look while you choose (Faithless Looting's and Brainstorm's spinning cards, Ponder's book, a search over your library) plays in the background for the others to see, and ends as soon as you have chosen
- Creatures killed in combat simply die: no more big spell effects picked from the killer's name (beams, fire, lightning across the table). A dark creature's short stab and deathtouch's withering stay
### Fixes
- Main menu: Play's icon and diamond were nearly invisible (drawn dark for a gold button that is dark now)
- Back in the menu after a game, its last messages no longer show up there (a game-over window over the menu after someone aborted the game)
- Choosing whom to attack (a player or their planeswalker): your attacking creatures no longer vanish from the table; they stay in your row, marked as attacking, with the arrow from them. Clicking an opponent's creature counts as clicking that player; only players, planeswalkers and battles are choices

## Version 2026.10.28.1013 · October 28, 2026
### New
- Drafts: a **Leave draft** button at the top of the draft screen (asks first): out of the draft and back to the menu
### Changes
- Leaving a game, a draft or a replay no longer restarts the whole client: only the table is made anew, the menus stay as you left them, and your connection to the server stays (no reconnect, no new login; your seat at a tournament table is never let go). Getting back to the menu or the table is quicker
### Fixes
- Drafts: double-faced cards get their flip button and show both faces on hover again (they weren't recognized by their front name)
- Tournaments: Back to the tournament now really opens the tournament's table (the game logged in again only once you opened Play, so it landed in the menu)
- Draft screen: the buttons at the top fit their text in every font (they overlapped with the wider ones)
- Drafts: the game no longer crashes the moment your first pack arrives (it happened to the drafter whose own portrait was drawn; only in the installed game)

## Version 2026.10.27.2050 · October 27, 2026
### New
- Choosing a Commander deck: each deck's bracket shows as a ribbon on its tile (as on the Decks screen)

## Version 2026.10.27.1944 · October 27, 2026
### New
- Double-faced cards in the draft: a small ⟲ button (or a right-click) turns them over; pointing at one shows both faces, in the draft and in deck building; a meld card (Graf Rats) shows the card it melds into (Chittering Host)
- Deck building: the art window has a set filter: every set the card was printed in (newest first); choosing one shows that set's printings
- Drafts: a Format dropdown: every set with boosters, newest back to the oldest (three of its packs), Chaos (every booster a random set, for everyone; Sealed: six random sets) or Custom (choose each pack: only there the packs can be clicked)
- **House rules for fun** when you create a table: pick any of One of each name (a nontoken permanent whose name is already on the battlefield goes to the graveyard, basic lands excepted), Commanders cascade, Draw two each turn, Monarch start and Initiative start (for the player who goes last), Treasure start, Only basic lands and Pauper-style (commons and uncommons only). Every player gets a "House rules" emblem listing them; the table tile and the table show them too. The AI's decks get basic lands only under that rule; Pauper-style doesn't apply to them. The ban list dropdown is now called "Ban list".
- **Planechase**, as a house rule: a plane lies above the turn strip (its picture large when you point at it; it can be moved in the layout edit mode). In your main phase, with the stack empty, the Roll button on it (or a click on the plane) rolls the planar die, a real 3D die with the chaos and planeswalker symbols: "Chaos!" does the plane's chaos ability, "Planeswalk!" takes everyone to a new plane. 21 planes. A planeswalk shows the new plane large in the middle of the table, in violet and teal aether smoke, before it lies down in its place; a plane's ability on the stack shows the plane's artwork behind its text and a card-sized cut-out of it on the right.
- **All of Planechase**: the whole Planechase Anthology, 86 planes and phenomena (it was 21): a real planar deck that visits every plane before any comes again, and phenomena (Chaotic Aether, Interplanar Tunnel, Morphic Tide, Mutual Epiphany, Planewide Disaster, Reality Shaping, Spatial Merging with two planes at once, Time Distortion) that happen once as you planeswalk into them.
- **Planechase Extended** (house rule): our own planes too, from worlds Planechase never visited (Urborg, Kaldheim, Eldraine, Kaladesh, Thunder Junction, Bloomburrow ...). Their cards are drawn in the game over the artwork of a card from that place, with its artist credited.
- **Sharper large art**: the commander entrance with card art, the plane entrance and our plane cards are gently sharpened (Scryfall's art is about 626 px wide, shown at up to 1,700 px on a 4K screen).
- **Artists credited** wherever art is shown without its card: the commander entrances, the stack window's picture, our plane cards.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- AI: landcycles only when it needs a land: a color missing, or a spell in hand more than one land away (lands out and in hand counted together; 6+ lands never). No more cycling a big creature away it can almost cast
- Screeching Soulbreaker and other "damage to each opponent and you gain life" abilities: a small drain line (as big as the life), not a big black beam
- Tournaments: "Back to the tournament" after your match brings you back to the tournament (standings, the next round), not the main menu; leaving the finished game took you off the tournament table
- Best-of-3: the sideboard waits until the last attack and the deaths have played out, shows the result a moment, then the result window goes so the sideboard can be used (it sat on top of it)
- AI: it no longer attacks with everything when the others could kill it on their turns: blockers stay home against a lethal counter-attack, commander damage counted (21 from one commander).
- Many creatures dealing damage at once (Rakdos Charm, a wipe of pings): the hits play together in one quick run instead of waiting for each one's effect.
- Triggers that ask you to pay mana (extort and the like) no longer ask when you have no mana left to pay them.
- Combat: the attack zoom stays open while you take attackers back (Undo, Reset, or a click on a declared one), and each player shows the damage your attackers deal them if unblocked.
- Combat zoom: a pile of identical creatures fans out a little when you point at it, so each card is easy to click.
- X spells with two X ({X}{X}): the most you can pay is worked out right (it showed 0 to 2,147,483,647).
- A scry, surveil or look at the top of a library no longer leaves the library fanned open (only a search opens it).
- No red line from a creature to what it damages any more (the hit and the number show it).
- Sagas get the small stack (their scroll plays the chapter).
- Piles of 6 or more on the table show their count on a badge (×9).
- Nether Traitor and the like: once one of its triggers has brought it back, the others leave the stack instead of asking again.
- AI: it doesn't evoke a creature whose trigger would find nothing (Reveillark with an empty graveyard).
- Combat: after blockers are declared you get the moment to use an ability or cast an instant (attacker and defenders), instead of it passing by itself; not while you skip ahead.
- Combat: a Reset button while choosing attackers or blockers takes them all back, to choose anew.
- AI: it mutates when the card pays off for mutating (it always cast normally); it no longer has its creatures fight Grothama just to lose them.
- Mulligan: the window stays as you take a mulligan and the new hand's window takes its place, no flicker in between.
- Main menu: the line under the title is no longer covered by the Play button (with taller fonts).
- Planechase: the plane belongs to the player whose turn it is, so its "you" is always the active player (it stayed with whoever planeswalked).
- The side players' life totals sit inside their plaque (they reached over its top).
- Dice are sharp on big screens: they are drawn at the screen's own resolution (1440p, 4K) and their textures are smoothed when small; the planar die's symbols are drawn from large pictures.
- Out of a game (you lost, the others play on): the decision panel stays exactly where it is, and "Back to the menu" appears inside it; it no longer grows over the switches below.
- Planechase: only the player whose turn it is can roll the planar die (XMage let anyone roll in any main phase).

## Version 2026.10.26.2339 · October 26, 2026
### New
- A new commander entrance for 40 commanders (your group's commanders and Elesh Norn): the commander, cut out of its art, floats over a light in its color identity and a bank of smoke lit in those colors (black smoke for a dark black figure, like Be'lakor or Ob Nixilis), its feet fraying into rolling fog with its name on it, soft light flares around it and energy gathering in its bright details. Commanders without a cut-out keep the art entrance. It is the default; Settings → Display (or Profile → Look) → Commander entrance can switch back to the card art.
- A font choice (Settings → Display → Font, or Profile → Look → Font): the classic Cinzel and Crimson Pro, Marcellus, Alegreya, Spectral, Vollkorn, Grenze, and two playful ones, Uncial Antiqua and Almendra. It changes at once, everywhere.
- Three new themes (Profile → Look → Theme):
  - **Velvet card table**: a wooden table with bronze fittings, stitched leather and a tufted velvet border; the rune circle (an eight-pointed star) and a band across the middle sewn in gold thread, the artifact and enchantment marks sewn in too; menus in smooth dark red leather with bronze frames.
  - **Marble with dark stone inlays**: white marble with a dark stone border between brass strips, the rune circle (a triangle) inlaid in dark stone with brass runes, a few small black and gold inlays across the middle, the artifact and enchantment marks stamped in black with a thin gold rim; menus in dark stone with dark gold frames.
  - **Green felt card table**: green felt in a dark wood rim with bronze brackets and brass studs; the rune circle (a seven-pointed star), a band across the middle and the artifact and enchantment marks sewn in gold thread; menus in obsidian with gold frames.
  - On all three, windows have small metal fixtures in their corners instead of the gold flourishes.
- Settings pages longer than the window now scroll (a scrollbar shows).
- Creating a Commander table: choose 4 players (the default) or 5–6 players; only a 5–6 player table gets the bigger table with six seats.
- Commander for up to 6 players. While 5 or 6 are in the game it is played in the split view: the player whose turn it is across from you, two players' boards in windows on each side. Once only 4 are left, the table switches to "Table, zooms only to choose".
- At 5-6 players the zooms (attacking, choosing targets) show every opponent side by side across the top, a little smaller. Cards in the side windows shrink further when three rows (creatures, artifacts and enchantments, lands) must fit.

### Changes
- **Deck rules** when you create a table, in a dropdown where you tick several: your ban lists, Pauper-style (moved here from the house rules), No Universes Beyond, Only fantasy Universes Beyond (Middle-earth, Final Fantasy, Avatar), cards from one plane only (Ravnica, Zendikar, Innistrad, Theros, Dominaria, Tarkir and 15 more, with their Commander sets), a deck value limit and a power limit (bracket). When you pick your deck at the table, the ones that can't sit there are greyed out, and pointing at one tells you why.
- The house rules are a dropdown too (tick any).
- A commander entering plays only the commander entrance (its art, large, over the table): a card's own custom entrance (and a god's constellation) no longer plays alongside it. As a plain card in a deck it keeps its own entrance.
- Two table layouts are left to choose in the settings: "Table, zooms only to choose" and "Split view, one each side". If you used one of the others, the split views and the focus seat become "Split view, one each side", the rest the table.
- Choosing a creature type: the types on the table come first again, then the three most common creature types in your deck, then a line and all the others.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a card hitting or draining every opponent (Extended Absence, "each opponent loses 1 life") playing its effect on one player after the other: they all lose life at the same time now.
- Fixed an error when a card blown away by a cyclone look was already gone.
- Fixed the block view showing creatures that can't block any of the attackers (Grave Titan against fliers): only the ones that can block one of them are in it.
- Fixed a deck in the deck list showing another deck's result ("Not legal" for a legal deck, a wrong card count in its note) when the deck builder checked its deck at the same time.
- Fixed the deck statistics' card types counting a card twice (an Artifact Creature under Artifacts and Creatures): each card counts once, under the same type as in the stacks.

## Version 2026.10.26.1750 · October 26, 2026
### New
- New card looks: Ancient Brass Dragon and Ancient Copper Dragon (their heads rising), Archfiend of Despair, Angel of the Ruins, Gauntlet of Power, Cloud, Midgar Mercenary, Iron Man, Armored Avenger, Sheoldred's Edict, The Reaver Cleaver, Buster Sword, Hangarback Walker; Fumigate has its own board wipe of fumes.
- New card looks: Elder Brain, Ob Nixilis, Captive Kingpin and Raphael, Fiendish Savior (rising over the table), Elspeth, Storm Slayer, Nahiri, the Lithomancer (hedrons rising out of the ground), Tezzeret, Cruel Captain, Karlach, Fury of Avernus, Keeper of Secrets, Cosmogrand Zenith, Sphinx of the Final Word, Mass Manipulation, Duplicant (the creature melting into liquid metal). Elesh Norn's whole figure now rises over the table.
- New card looks: Kaldra Compleat, Hero of Bladehold (its battle cry), Kalitas, Traitor of Ghet, Chandra, Torch of Defiance, Gideon, Ally of Zendikar, Valgavoth, Terror Eater (rising over the table), Lolth, Spider Queen, The Deck of Many Things, Delayed Blast Fireball, Magister Sphinx, Twinflame Tyrant; Organic Extinction has its own board wipe of blinding light.
- New card looks: Inferno Titan, Archangel of Thune and Ghalta the Immovable (their heads rising over the table), Umezawa's Jitte (a full moon), Batterskull, Grave Pact, Terastodon, Fires of Mount Doom (a fall of lava), Polukranos, World Eater, Dream Trawler, Sanguine Bond, Terminus.
- New card looks: Improvisation Capstone (blobs of molten paint flung out of the library), Jet Medallion, Ornithopter of Paradise, Patchwork Banner, Resourceful Defense, Worn Powerstone, Elesh Norn, Grand Cenobite (her head rising over the table), Cryptic Command (its glyph of light), Massacre Wurm, Wurmcoil Engine, Hornet Queen (a swarm of hornets), Xenagos, God of Revels.
- Every god shows its art as a constellation in its colors as it enters.
- New card looks: Shadow of the Enemy (Barad-dûr's storm over the graveyard, the souls floating over on smoke), Simic Ascendancy, Sword of the Animist (green vines twining up the blade), Mithril Coat, Mox Amber, Razorkin Needlehead, Priest of Titania (misty lines of mana from each Elf), Incubation Druid, Thrummingbird, Herald's Horn, Urza's Incubator, Mentor of the Meek.

### Changes
- Every spell with a look of its own uses the small stack window, so the window no longer covers its effect (counterspells keep the large one, with their target in view).
- A land entering the battlefield now makes a card-flick sound (a different one each time) instead of the heavy thump.
- A creature killed in combat by a dark creature no longer gets black beams with heavy smoke across the table: a short stab of a dark blade and a wisp of black smoke instead.
- Menace: painted demon eyes now open out of smoke above the attacker, glow red and narrow now and then.
- New setting "Keep cards in place while choosing targets" (Settings, off by default): when you choose several targets (proliferate, "any number of"), every card stays where it is as you pick it.
- Deck builder, stacks: a click moves a card to the sideboard (and from the sideboard back into the deck), Ctrl+click takes it out of the deck, a right-click opens its menu. The menu is the same for cards in and outside the deck: Change art, Add copies (type how many), Move to sideboard / Add to sideboard, Remove from deck / Add to deck, Card details (rules text, the price of the printing in use, every artwork 10 at a time, the sets it was printed in).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed creatures whose name merely contains a big creature's word getting the big entrance (Priest of Titania thudded down like a titan).
- Fixed the game crashing when you went back to the menu after a game, while an effect was still playing.
- Fixed a mulligan to fewer than 7 cards opening two windows to choose the cards for the bottom of your library.
- Fixed the highlighted lands when you drag your commander to cast it: they now include the commander tax.
- Fixed cards in a window lower down reacting to the mouse when two windows overlapped: only the window on top responds now, in every window.

## Version 2026.10.26.0945 · October 26, 2026
### New
- New card looks: Gisela, Blade of Goldnight (a sunrise and wings of light), Grenzo, Havoc Raiser, Harvester of Souls (a soul off each creature that dies), Helm of the Host, Kefka, Dancing Mad, Rakdos, Lord of Riots (a pillar of fire), Shared Animosity, Solphim, Mayhem Dominus, Sword of Feast and Famine (a black-and-green blade burning with dark and green fire), Underworld Dreams (ribbons of dream-nebula), Jhoira, Weatherlight Captain.
- Martial Coup has its own board wipe: a golden storm of dust and blades, then a dust wave tearing through the creatures.

## Version 2026.10.25.2354 · October 25, 2026
### New
- New card looks: Cathars' Crusade (banners flapping in the wind; a white wisp leaping from creature to creature, growing), Chandra's Ignition (a red nova under streams of fire), Cloud Key, Curse of Hospitality (red ribbons wrapping the cursed player like a mummy), Darksteel Plate, Dreadhorde Invasion, Duty Beyond Death (golden waves knocking arrows away), Elspeth, Sun's Champion, Erebos, God of the Dead (its art as a star sign in purple stars, an aurora), Genji Glove.
- Fell the Mighty and Final Act have their own board wipes: a sword before a rising sun, or six skull runes and a veil rune, then a wave that burns each creature to a crisp (Final Act: to ash, with purple embers).

## Version 2026.10.25.2110 · October 25, 2026
### New
- New card looks: Bolas's Citadel (its citadel rising behind it; a black pulse on each use), Authority of the Consuls, Aetherize, Bala Ged Recovery, Faerie Mastermind, Relic of Sauron, Temur Battlecrier, Sun Titan (a sunrise), Guardian Project, Harmonize, Lotus Cobra, Mana Geyser (lava thrown from a geyser).

- Link any deck to its Moxfield or Archidekt page (the deck's ⋯ menu: Link to Moxfield or Archidekt…), then update it from there whenever it changes there.

### Changes
- Flying effects leave real trails of smoke, embers and glowing motes behind them.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed The Aetherspark being offered as something to attack while it's attached to a creature (it can't be attacked then): planeswalkers and battles none of your creatures may attack are no longer clickable in the attack view.
- Fixed portraits with a chosen artwork showing as a red X to everyone else (the server dropped the artwork's set and number from it).
- Fixed decks changing by themselves in the deck builder: a click on a card in your deck (to look at it in a stack) moved it to the sideboard, leaving a Commander deck at 99 cards (and a click back on it put it in again, 101). A click now only opens the card's options; the legality line says when a Commander deck has cards in its sideboard.
- Fixed choosing X for a cost paid with something other than mana (Retribution of the Ancients' +1/+1 counters, life, cards): it was capped at the mana you had; now up to all you have of it.

## Version 2026.10.25.1816 · October 25, 2026
### New
- Coin flips show: the painted coin is tossed up, spins over the table and lands on the side that came up (the king or the moon), glowing green or red for a won or lost call (Mana Crypt, Krark's Thumb ...).
- New card looks: Temur Ascendancy, Kutzil, Leyline of the Guildpact, Lotho, Black Market Connections, Baleful Strix, Deadly Dispute, Morophon, Big Score, Tatyova, Skullclamp, Solemn Simulacrum. Ghostly Prison raises a wall of white swords in mist; each attack toll shatters one.
- New card looks: Goblin Anarchomancer, Return of the Wildspeaker, Hardened Scales (scale armor growing over it), Culling Ritual, Tireless Provisioner, Akroma's Will, Muldrotha (a torrent of water its art takes shape in), Eerie Ultimatum, Deathrite Shaman, Mayhem Devil, Beast Whisperer, Wild Growth.
- New card looks: Crop Rotation, The Great Henge (vines close a circle in a ring of standing stones and a green portal opens), Whirlwind of Thought (a tornado of runes on each spell), Storm-Kiln Artist, Rapid Hybridization, Explore, Professional Face-Breaker (a flail swung into the portrait), Rishkar's Expertise, Village Rites, Scute Swarm (glowing insects swarming to each copy, more the bigger the swarm).
- New card looks: Mirari's Wake (a shiny white-green orb, an aurora over your side), Elas il-Kor, Thrill of Possibility (the discard burning), Harrow, Nissa, Leyline Tamer, Grand Abolisher (a white hush, a seal on each opponent), Pitiless Plunderer, Sylvan Library (forest light through falling leaves), Hexing Squelcher, Revitalizing Repast, Eladamri's Call, Malakir Rebirth (red mist; coming back in red mist).
- New card looks: Zulaport Cutthroat, Gamble, Goblin Electromancer, Maelstrom Wanderer (a storm vortex; its own whirlpool cascade with lightning), Inspiring Call, Gleaming Splendor, Archmage Emeritus, Morbid Opportunist, Seedborn Muse, Viscera Seer, Inkshield, Finale of Devastation (vines and a green nova).
- New painted art in looks: Hardened Scales' reptile scales, Boros Charm's golden hex bubble, the Blood token's breaking vial, Cauldron of Essence's cauldron, Path to Exile's rune portal, painted slashes, trails and water jets.
- New card looks: Impact Tremors (glowing lava cracks to each player), Nissa's leylines, Cauldron of Essence (a cauldron boiling over), Unexpected Windfall, Withering Torment, Infernal Grasp (a demonic hand drags it down), Orcish Bowmasters, Avenger of Zendikar, Snap, Hullbreaker Horror (a dark sea surge), The One Ring (its Eye of fire in the ring, the inscription in Tengwar), Exploration, Dryad of the Ilysian Grove (its art as a star sign), Diabolic Intent, Reality Shift.
- Save login on the login screen: stay logged in on this PC, on each server you use.

### Changes
- Fire that behaves like fire: flames grow out of a spreading scorch, flicker between many painted shapes, and flying fire streams back against its way with smoke and wisps.
- Many effects use the new low-detail paintings (weapons, the demon eyes, chains, vines, roots, the action cues) and a mix of both styles for smoke, mist, sparks and flames.
- Painted coins everywhere a single coin is shown: they tumble down, bounce on the table, rock on their rim and settle.
- Life drains are as big as the life: one life is a small, thin line.
- Kodama's Reach's tangled vines, Grim Affliction's veins from every edge, stabs that ram through, the Clue's magnifying glass, a golden-brown Food roll.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed logging in on the test server logging you out of the live one (and back).

## Version 2026.10.25.0105 · October 25, 2026
### New
- New card looks: An Offer You Can't Refuse (a red seal, the spell gone in a heap of gold), Boros Charm (by mode: a fireball, white-gold shields, crossed swords), Rhythm of the Wild (a drumbeat; your creatures land with haste streaks), Smothering Tithe (a golden glow; the coin flies from the opponent who drew), Growth Spiral (a green and blue leaf spiral), Dovin's Veto (a sphere of light: it can't be countered), Swan Song (feathers; its Bird arrives in a poof of feathers), Esper Sentinel (a white eye over the spell), Ruinous Ultimatum (three sigils over the opponents' side, their permanents shatter), Deflecting Swat (sparks, a bent streak), Garruk's Uprising (a green roar; claws across big creatures), Jeska's Will (red orbs out of the opponent's hand, the exile glowing).

### Changes

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed new cards (the original dual lands, Plea for Power ...) taking up to a day to show up in the deck builder's search: the game looks for a new card list at each start (at most every half hour) instead of once a day.

## Version 2026.10.24.2343 · October 24, 2026
### New

### Changes
- Painted looks for tokens and actions: a Clue is examined under a magnifying glass, a Food roll loses a bite and crumbles, a Map unfolds and its ink route draws itself, a Blood token's vial drains, clasps shut round a creature that gets equipped or enchanted, shadow hands take a permanent whose control changes, an hourglass turns while a suspended card waits. Ward: a seal holds over the permanent while its toll shows, then breaks. -1/-1 counters, wither and infect: veins creep over the creature. Other counters (shield, oil, stun ...): a counter stamp. Cards exiled from a graveyard turn to paper ash over the pile. The monarch's crown is the painted one now (flying in and worn). Control taken: a chain in the stealing card's color creeps wiggling from the new controller to the permanent, then mist behind it and painted claws (no drain any more). -1/-1 counters: the veins grow up the creature a strand or two at a time. Graveyard hate: black vapor and mist behind the shredded cards. After a fire spell or an explosion, thin smoke keeps curling up from where it hit. Lasting afflictions show: violet vapor keeps curling off a creature with -1/-1 counters, a dark one off a creature under an opponent's Aura (Pacifism, a Cursed Role ...), as long as it lasts. A Blood token's vial fills red in clear glass, then shatters and the blood spills. Rift Bolt: red lightning out of a rift at its caster. Sedgemoor Witch enters in black vapor and mist with swirls and tiny bats.
- Painted card looks: Generous Gift's elephant sits down on the card, Cyclonic Rift's storm has a painted tornado at its heart, Three Visits shows forest spirit faces, Sol Ring's ring is painted gold, Demonic Tutor's shadow demon rises inside a red-lit cloud of smoke. Deadly Rollick stabs a flurry of daggers through the creature, one after another, all pulled back together as it goes; Assassin's Trophy stabs a bloodied dagger. Both only sound the knife going in, with a meaty hit. Toxic Deluge's oil rain splashes acid drops and oily strands. Victimize's kris and steel-link chains, Kodama's Reach's roots clutching the library, Cultivate's green mist and blooming flowers, Swords to Plowshares' painted sword.
- Withering (poison removal, deathtouch) makes no sound of its own any more.
- Admins: the old FX Lab is gone; the Card Workshop and the FX Studio (one tool) took its place.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed the looks of Clue, Food, Map, Blood and Treasure tokens being used (sacrificed) never playing: the game calls them "Clue Token" and so on.

## Version 2026.10.24.1839 · October 24, 2026
### New
- 34 new cards from XMage's latest update, among them Tamiyo, Upriser Crowned, Origin of Iron Man, Silver Surfer, Galactus's Herald, Thor, Asgard's Avenger and Storm, Queen of Wakanda.
- 8 cards the group's decks use that XMage didn't have yet: Kid Loki, Photon, Mighty Marvel, Scarlet Witch, Chaotic Avenger, Azog, Moria's Ruin, Rhovanion Rampager, Jhoira, Weatherlight Corsair, The Ur-Sphinx and Jace, Multiverse Architect. Every card in the group's decks is in the game now.
- 73 more cards the precons use, so every precon plays complete: the Marvel Super Heroes Commander decks (Galactus, Devourer of Worlds, Loki, the Deceiver, Ultron, Unlimited, M'Baku, Okoye, Hawkeye, Hercules ...), the Doctor Who decks (The War Doctor, Missy, The Pandorica, The Moment, Don't Blink, the Cybermen ...), Reality Fracture (Jace's Machinations, Uldaros Theorix, Venser, Dack Fayden ...), The Hobbit (Gollum, Riddle Master, Elrond, Moon-Reader ...), Aminatou, Veil Piercer, Durnan of the Yawning Portal, Feather, Radiant Arbiter, Zinnia, Valley's Voice and more. Loot, the Anomaly hits as hard as his power is negative, and Doomsday Confluence takes as many modes as X (up to 20). Not playable: Missy's "chaos ensues" and Susan Foreman's planeswalking (the game has no planes).
- 40 of the newest cards: Loki, Lord of Misrule, Reed Richards, Smartest Man, Silver Surfer, Cosmic Voyager, Taskmaster, Nick Fury, Daredevil, Hulkling and more from Marvel, The Hobbit's Galion and Old Fat Spider, the Transformers Blaster, Prowl and Soundwave, Deadpool, Trading Card, The Celestial Toymaker, Lorehold, the Historian, Casey & Raph, Secret of Bloodbending, Cryptic Spires and others. Every Commander-legal card from 2021 on is in the game now. Not playable: The Celestial Toymaker counts only its own piles (no other pile or guess effects count yet), and Cryptic Spires' two colors are chosen as it first enters instead of at deck building.
- New card looks: Rakdos Charm (an artifact blown apart, a graveyard burning, small fireballs for the pings), Deadly Rollick (a violet knife, souls drifting off), Propaganda (a blue spiral on every taxed attacker), Damn (a white-and-black sigil, the creature crumbling), Enlightened Tutor (a golden book in holy light), Mana Drain (a blue and red vortex), Vampiric Tutor (blood splashing), Mind Stone (a psychic swirl, a glint as it draws), Victimize (a ritual circle with chains), Annie Joins Up, Delighted Halfling and Faeburrow Elder (their own entrances).

### Changes
- The FX Studio has the Card Workshop's layout (the list on the left, the effect's sample card, its state, the notebook with Color, Path, Sound, Tags, Used by and Requests), and a switch at the top goes between the two at once; a card from the Studio's lists opens in the Workshop without reloading.
- The FX Lab and the Card Workshop show a card's look exactly as a game does: they read the same list of card looks, and draws, discards and removals play through the game's own path.
- Escape goes back on every screen: the lobby a page up, Decks (its deck builder first), Settings, Profile, Replays, Seasons, the Workshop and the FX Lab.
- Status texts use one set of colors everywhere (fine, warning, problem).
- Card names as you type (the profile's avatar, the card fields) come from the offline card data: instant, and without an internet connection.
- Leaving a game works the same from the menu and from the game-over screen (a replay just closes, a tournament game is given up).
- Effects make fewer new materials and textures while they play (smoother big effects).
- Effects spawn their sparks, smoke and trails the same way on every screen (as on a 144 Hz one), and a huge effect can't flood the table any more.
- At most 400 card pictures stay loaded (a long session used more and more video memory); a commander's animated art loads in the background as the game starts.
- Connection lost: the client tries again every 3 seconds for 2 minutes, then logs you out.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a second game in the same window (a rematch, a tournament's next game) taking the first game's turn order and commanders: the table couldn't seat the players.
- Fixed Beast Within's Beast growing out of the torn card twice.
- Fixed decks with cards printed under another name (Marvel, Transformers, Final Fantasy and Secret Lair printings: "T'Challa's Protection", "Megatron", "Balamb Garden" ...) counting them as cards the game doesn't know: they play as the cards they are (Teferi's Protection, Blightsteel Colossus, Command Beacon ...).
- Fixed combat hits and lifelink not updating the life totals in the four-player rows and the side windows until the next table update.
- Fixed two removals at the same time mixing up their looks (where a card is exiled to, where the rocks or claws hit).
- Fixed emblems going to the wrong place after your plate was moved in layout edit mode.
- Fixed a few effect sounds and shakes not following the effect speed.
- Security: passwords and login tokens are never written to the server log any more; a failed request only logs what kind of message it was.
- Security: after six wrong passwords for a name, logins for it wait a few minutes; passwords can have at most 128 characters.
- Security: replays, collections, cube imports, deck brackets and bug reports need a login; oversized messages are refused.
- Security: avatars, sleeves, collections and draft settings sent to the server are cleaned to plain text; drafts only take known set codes, and cube imports run one per player.
- Security: player names, chat, card names and server messages can no longer carry text markup (links, images) into the chat, replays or the deck builder.
- Security: the test switches that open the Workshop, the FX lab, the Studio and the card review only work in development builds.
- Fixed a save that could lose data: accounts, decks, settings, stats, collections, seasons and card profiles are saved whole or not at all, and a file that can't be read is kept aside instead of being overwritten.
- Fixed the server keeping every finished game in memory until a restart; it lets go of a game a minute after it ends.
- Fixed watching the same game a second time playing every animation twice.
- Fixed small server leaks: each window's helper thread and ping timer now stop when it closes or logs in again; timers share one thread.
- Fixed a rare server error when someone logged in while a message went out to everyone.
- Fixed effects that could wait forever for a card that left the table: they give up after 5 seconds and the game goes on.
- Fixed the table freezing for good when the game screen closed in the middle of an effect, and for 10 seconds on a message missing its data.
- Fixed looping effect sounds (wind, hum) playing on in the menu after leaving a game mid-effect.
- Fixed Assassin's Trophy playing a second, generic look after its knife and rune.
- Fixed Vandalblast's artifacts vanishing before its meteors hit them: each goes as its meteor lands.
- Fixed Beast Within, Pongify and Rapid Hybridization showing the standard kill on top of their own rip and puff.
- Fixed a combat hit after non-combat damage briefly showing an old life total and a wrong number.
- Fixed the deck you pick per format not following your account to another PC.
- Fixed Back after editing a finished draft's deck going to an old screen; it goes to the menu.
- Fixed a card search in the deck builder getting cards from the previous search mixed in.
- Fixed set pictures stopping to load after a few failed downloads.
- Fixed the report window erroring when closed with Escape right after sending.
- Fixed a failed update leaving the server stopped: it is checked first and always starts again.
- Fixed errors when a creature without a power total hit something, and when a life number had already gone.
- Fixed effects that could hang when their card was removed mid-way (every effect's wait now gives up after 5 seconds).
- Fixed a fight being paired with the wrong creature after a fight whose second creature had already left.
- Fixed the card list download not being retried at the next start after a failed download.

## Version 2026.10.24.0148 · October 24, 2026
### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed card prices in the deck builder: a card without a chosen printing shows the cheapest normal price, not the newest printing's (Nykthos showed its Pro Tour promo's).
- Fixed the offline card search missing cards whose main printing is digital only, such as the original dual lands (Tropical Island, Underground Sea ...).

## Version 2026.10.24.0104 · October 24, 2026
### New
- Added the card's own effect to the Card Workshop: it says what custom effect a card has (its own look, entrance, animated commander art, card review looks) and Play its effect plays it on the table.
- Added Supreme Verdict's own wipe: light beams down with a long deep thud and thunder, bursting into an explosion of light as it lands, then a nova rolls out (the table bending in a slightly wavy ring, a thin blue line on its crest, blue-white fire and hundreds of painted wisps streaming back inward off it, vapor and smoke behind) with a swelling swoosh and low fire crackling, tearing each creature apart as it reaches it.
- Added more card effects: the white board wipes (Supreme Verdict, Austere Command, Farewell, Day of Judgment) bring light down on the table like Wrath of God, Damn and Living Death open the black hole, Force of Will, Force of Negation, Fierce Guardianship and Pact of Negation burst into blue fire before countering, and more removals end their own way (Abrupt Decay, Nature's Claim and Krosan Grip rot, Assassin's Trophy, Hero's Downfall, Infernal Grasp, Go for the Throat, Doom Blade, Murder, Fell the Profane and Tear Asunder in shadow smoke, Sink into Stupor and Into the Roil in a dark tide, Untimely Malfunction and Smash to Smithereens shattering metal, Disenchant, Witch Enchanter and Stroke of Midnight in light).
- Added more card effects: Despark (a white and a black bolt), Anguished Unmaking (unravelling into light and shadow, souls rising), Putrefy (rot and green spores), Void Rend (a violet rift swallowing it), Deadly Rollick (shadow smoke), Vandalblast and Abrade (shattering metal), Enlightened Tutor (a white flash and feathers), Worldly Tutor (leaves bursting from the library), Mystical Tutor (a spellbook), Phyrexian Arena (a dark circle spreading under it), Timeless Lotus (a lotus of light and petals), and spellbook pages for Faithless Looting, Windfall, Sign in Blood and Read the Bones.
- Added effects of their own for more cards: Sakura-Tribe Elder bursts into cherry blossom petals when sacrificed, Feed the Swarm sends a swarm of insects over its target, Bedevil, Damn, Terminate, Rakdos Charm and Mortify burn an occult sigil into the air over theirs, spectral chains sweep over your side for Ghostly Prison, Propaganda, Sphere of Safety and Windborn Muse, Mystic Remora sends water ripples, Rhystic Study opens a spellbook and Ponder, Brainstorm, Preordain and other cantrips turn its pages, and Cyclonic Rift and Chaos Warp swirl with painted energy.
- Added animated art to the commander entrances of Felothar the Steadfast, Atraxa, Edgar Markov, Karlov of the Ghost Council, Kenrith, Krenko, Mayael the Anima, Ob Nixilis, Captive Kingpin, Rhys the Redeemed, The Ur-Dragon and Yuriko: their art moves as they enter.
- Added a Set filter to the deckbuilder's card search: only the cards printed in that set, each shown in its printing from it (with Every art: each of its printings there).
- Added the bracket as a ribbon on each Commander deck's box in the deck overview, in the bracket's color; it is kept, so it shows at once next time, and worked out again when the deck changes or with Refresh bracket in the deck's menu (the deckbuilder's Refresh updates it too).
- Added the whole card list offline: every card and every printing comes from the server (refreshed once a day from Scryfall), so the card search is instant and doesn't run into Scryfall's limits; searches show 30 cards at a time, and a card whose picture can't be loaded shows as a plain card with its name, cost, type and text.
- Added card prices: every printing in the art choice shows its Cardmarket price (trend price, refreshed daily) and opens its offers from German sellers on Cardmarket; the deck list shows each card's price and the Statistics the deck's value.
- Added Suggest cards to the deckbuilder (Commander decks): the cards decks with your commander play most (EDHREC) that your deck doesn't have yet, by category, sorted by how often they're played or by synergy; one click adds a card. Cards that would raise the deck's bracket are marked (Game Changers, mass land denial, a third extra-turn card).
- Added effects of their own for more of the most played cards: Heroic Intervention and Flawless Maneuver (a golden shield dome over each group of your permanents), Swiftfoot Boots (thin wavy speed lines and feathers), Lightning Greaves (small golden lightning trailing in and crackling over it), Beast Within (the card tears open from the middle along a glowing green seam, its halves peel away and the Beast token grows out of the tear), Generous Gift and Pongify (the permanent dissolves in white light or vanishes in a cloud of small blue puffs and dust before its token rises) and Lightning Bolt (a heavy red bolt from the sky leaving a smouldering scorch mark).
- Added the initiative banner to the layout edit mode: it has a place of its own by each player's portrait that can be moved and sized, and the banner follows it.
- Added size buttons to the layout edit mode: the picked part bigger, smaller or back to its own size (also with + and − on the keyboard).
- Added switches to the UI Review: the initiative, more player counters (energy, experience, rad), commander damage and day/night.

### Changes
- Changed the choosing spells (Brainstorm, Faithless Looting, Frantic Search): their cards keep spinning in the middle of the table, for everyone, for as long as their player is choosing, and the end (the cards put back, the discards burning or tumbling) plays when the choice is actually made.
- Changed library searches (land searches, tutors, Path to Exile's land ...): while a player is choosing from their library, it stays fanned open and scanned for everyone, the card's own searching look playing (Kodama's Reach's roots, Three Visits' spirits, a tutor's look), and it folds back when the choice is made.
- Changed Fierce Guardianship: a crackling proton stream shoots from your portrait to the spell, energy strands twisting round its core in blue and gold with tiny red lightning in it, the whole beam wandering side to side, flaring where it lands.
- Changed Teferi's Protection: after the time bubble closes, a flash of white light (as Supreme Verdict's) over mostly your side of the table, and everything inside is phased out (barely visible) until it fades.
- Changed Sakura-Tribe Elder: it vanishes in a shower of cherry blossoms that drift onto the library, and the petals carry the land to the table, landing in blossoms.
- Changed Frantic Search and Faithless Looting: three cards spin in the middle of the table while you choose, crackling with lightning, then one goes to your hand and two to the graveyard. Frantic Search's cards spin and each in turn shoots up and out and stays a moment, its spin halted, as if you were looking at it, throwing blue sparks, the discards tumbling carelessly, and its lands untap with blue glints; Looting's cards are ripped out of the library, one or two of their edges singed and burning while you choose (ragged black char, glowing red embers and a bright line, flecks flaking off), and the discards burn up where they are like the other card burnings, their ash then blowing to the graveyard, the air roaring as it is pulled into the fire.
- Changed Vandalblast (after its art): a red energy orb swells over your portrait (overloaded: longer and bigger the more artifacts), black smoke drawn in round it and blue lightning crackling over it, with a low energy hum and thunder, then an arcing, wobbling meteor of fire crackling with blue and red lightning flies from your portrait trailing black smoke lit red, the table's lightning striking down as it blasts the artifact apart with a small black-red shockwave and thunder rolling after; overloaded, a rain of them.
- Changed Putrefy: one of the two strands of its poison spiral is black; where it hits, rot cracks through it, flakes crumble off, green spores rise, and a black flower grows out of the moulding card.
- Changed Cyclonic Rift: a gust of wind blows the permanent off to its owner's hand; overloaded (after its art), a huge red-violet tornado funnel rises in the middle of the table, sucks up every permanent and whirls them round with it while blue lightning strikes round it, then a tilted shockwave with red, blue and violet wisps flings each one off to its owner's hand.
- Added to the Card Workshop: an Overloaded check box beside Play its effect, to see a spell cast overloaded.
- Changed Generous Gift: painted rays of light fall on the permanent as it dissolves into rising sparks, and the Elephant sits where it was in the light, white and glowing, with a stomp and a thud before it goes to its place.
- Changed Terminate: a red and a black slash cross the creature, red cracks split it, red-black fire bursts out of the cuts with black smoke, and it burns up in dark red fire.
- Changed Brainstorm: three cards fly to the middle of the table and spin there while you think, blue lightning crackling between them, energy beams flashing, a blue wisp aura streaming off them and an electric hum; then one goes to your hand and two back onto the library.
- Changed Birds of Paradise: it enters in a poof of feathers in all five colors drifting down.
- Changed the mana swirl for black mana: obsidian-dark wisps with a violet sheen, a darkness behind the card.
- Changed Dark Ritual: in the middle of the table, black smoke and a ring of smoking black runes, three big black orbs spinning round trailing smoke and dark wisps, frayed by black and violet lightning, then flying into the caster's mana.
- Changed Anguished Unmaking: a spear of light stabs into the card, an orb of light swells above it and bursts into light and smoke, and the card burns away from the top in an erratic front of white-gold light, black wisps and flakes streaming off it.
- Changed Kodama's Reach: a braid of roots twisting round each other like an old vine, leafy twigs off them, grows from your portrait in a bow over into the library, and a vine pulls the land out onto the table.
- Changed Three Visits: three forest spirit faces loom in the middle of the table a moment, then burst into a storm of leaves.
- Changed Lightning Greaves: lightning strikes down onto it from above, a big bolt in the middle and smaller ones from the sides.
- Changed Sol Ring: its sun is painted now (a soft glow, two star bursts turning against each other, golden embers drifting off it), the gold ring in front of it trailing sparks.
- Changed the mana swirl (mana rocks and mana creatures: Arcane Signet, the Talismans, Birds of Paradise ...): a glow behind the card split into its mana's colors (no ring), painted wisps in those colors winding round it, painted glitter dropping off them, and they meet at the top in a painted star.
- Changed Chaos Warp: the table warps round it into red rings running inward and twisting, its eye a painted orb of darkness with a red rim, the storm whirling into it painted smoke.
- Changed Swords to Plowshares: a star flashes as the light strikes, the creature dissolves into rising golden sparks, and painted golden motes settle into the player gaining the life.
- Changed Path to Exile: the creature is blown away into pale flakes and motes streaming toward its owner's exile, soft white wisps along the way.
- Changed Assassin's Trophy: the creature is backstabbed: a slit tears open in it and the blade of a green-glowing knife comes out of it from behind in a burst of black and green, the wound dripping blood and black and green poison, a green rune edged in black burning on it with green wisps winding round it like vines, then its soul is torn out and rises into the shadow smoke.
- Changed the land searches (Cultivate, Farseek, Nature's Lore, Rampant Growth ...): the library glows and leaves swirl up as it is searched, a ribbon of wisps in the land's color and leaves carries it to the table, more leaves and painted wisps rise, a painted dust cloud and pebbles where it lands; Cultivate's second land goes to the hand trailing leaves.
- Changed Heroic Intervention: each dome is a high translucent golden shell with a sheen that holds for a few seconds, a golden star flashing as it forms and glints running along its rim.
- Changed the Card Workshop: Swords to Plowshares, Path to Exile, Assassin's Trophy and the land searches play their whole look there now.
- Changed Void Rend: embers keep flying off the card and black-violet vapor rolls off it and rises.
- Changed Phyrexian Arena: a smaller blood drain, with black slick dripping off it.
- Changed Bedevil, Damn, Terminate, Rakdos Charm and Mortify: the sigil falls from above and smashes into the card, glowing red-hot, a small ring of runes flaring round it.
- Changed Pongify and Rapid Hybridization: a thick cloud of smoke swallows the whole card, and the token is uncovered as it thins.
- Changed Beast Within: something thumps against the card from inside, then it bursts open from the middle like a cocoon, four torn flaps peeling outward, slime spattering and dripping, and the Beast bursts out.
- Changed the Card Workshop: removal spells now kill their target when played, and the table is put back once the effect is done.
- Changed Demonic Tutor: a black cloud gathers in the middle of the table over a faint red pentagram, a ring of red runes turning round it and the demon's eyes opening in it, while a red-black runed mist creeps in round the screen; a thick stream of smoke reaches to the library, and the card found is carried to your hand wrapped in rolling black smoke.
- Changed Force of Will, Force of Negation, Fierce Guardianship, Pact of Negation and Mental Misstep: rippling rings spread far round the caster's portrait like a shield on water, the table bending under each, then a thick beam of blue fire with flames licking off its edges shoots from them to the counter's rune.
- Changed Craterhoof Behemoth: its shockwave lies tilted on the table like the ring of dust, starts as the card hits the table, bends the table more the more creatures stampede, carries its dust along on the wave streaming back inward, and a glowing green elephant's foot stomps onto each of your creatures as it passes, kicking up dust (no green wave or pulse anymore).
- Changed Lightning Bolt's scorch: a thin smoke trail rises off the burnt patch while the embers glow, the embers each pulsing with a soft glow and cooling from yellow to red.
- Changed Blood Artist: shorter, smaller blood drips and a thinner drain line.
- Changed fireballs to a painted fireball flying head first with its flames streaming behind, explosions to a painted explosion (a flash, boiling fire, smoke), Craterhoof Behemoth and big creatures to roll out a painted ring of dust and rocks, Swords to Plowshares, Enlightened Tutor and Generous Gift to bring light falling from above, and Propaganda, Annie Joins Up and Windborn Muse to unfurl a waving banner.
- Changed more effects to painted pictures: wet blood worked into Blood Artist's strokes, ghostly souls streaming into Reanimate trailing black-purple smoke in the same breeze, big creatures cracking the floor in their colors as they land, a painted magic circle under the counter rune, the floor cracking where Lightning Bolt strikes, and twisted metal and gear fragments bursting off destroyed artifacts.
- Changed Blasphemous Act: the floor cracks open in a pentagram under the cards (jagged, frayed cracks pressed into the stone), fire wells up in the cracks with flames rising in spots, fine fractures splinter off the lines, zigzag cracks of fire race out to each creature and each bursts into flames, while a red-black mist creeps in round the screen's edge with glowing runes spelling the card's name.
- Changed explosions: a smaller fiery core with painted flames bursting through it, dark smoke bursting and rolling over it with the fire still glowing red inside it (they were mostly an orange blob).
- Changed more effects to painted pictures: a hexagon shield dome for Heroic Intervention and Flawless Maneuver, painted feathers for Swiftfoot Boots, a frayed paper edge on Beast Within's tear, bursting smoke puffs for Pongify, painted light flashes on explosions and Lightning Bolt, flickering painted flames on burning cards, painted wisp strokes in Atraxa's wave and stone chunks flying when cards are crushed and when Craterhoof lands.
- Changed the grow effect (monstrosity, adapt): instead of a wave up the card, it swells like a serum wearing off, one part after another suddenly bulging and wobbling, stretching the parts next to it, until the whole card is big; then it springs back to its size.
- Changed a card burning up: painted flames lick along its burning edge, burning flakes with glowing edges flutter up off it, and it crumbles into finer pieces.
- Changed the effects to painted sprites: smoke puffs, dust clouds, sparks and embers and falling leaves are hand-painted now, the bats (Vampiric Tutor, Edgar Markov, Mirkwood Bats) are painted bats beating their wings, and every fire (fireballs, burning cards, explosions, Blasphemous Act's ring of fire, the storm's clouds) burns in painted flames and smoke.
- Changed haste: the creature dashes in with painted motion streaks in its own color (dash and Swiftfoot Boots: golden), and the table's lightning crackles along its edges in its color.
- Changed Atraxa's proliferate at the end of turn: a wave of fine wisps in her four colors fans out from her portrait instead of thick rings.
- Changed picking in the layout edit mode: one part at a time, picking another lets go of the one before.
- Changed the mana orbs, counters and commander damage again: each group now stands on its own point on the table, so every group of every player moves freely in the layout edit mode without moving the others.
- Changed the initiative banner: a turned pole with brass bands, a crimson banner with gold trim, a swallowtail and a golden sun, a flickering torch with embers, leaning slightly.

## Version 2026.10.23.0026 · October 23, 2026
### New
- Added Alt+click on a card in your hand: it is revealed to the other players in their reveal window.
- Added right-click on a double-faced card to turn it to its other side; double-faced cards in hand and library now show both sides on hover.
- Added Update from link to a deck's menu: a deck imported from Moxfield or Archidekt is imported again in place, keeping its name, format and art.
- Added Choose all for effects with any number of targets (Proliferate and the like): every eligible target in one click.
- Added the bracket plaque to the deckbuilder: the bracket's number large in its color, its name, and a list of why: each criterion with the bracket it points to and the cards behind it (Game Changers, mass land denial, combos, extra turns), plus what the deck passed; a Refresh button and What are brackets?
- Added a player's floating mana, counters and commander damage to their Static effects window, each in its frame.
- Added paying from your mana pool by hand: with Autopay off, floating mana is no longer spent on its own; while you pay a cost its frame lights up and a click on a color pays with that mana.
- Added yourself as a choice in the target zoom: when a spell or aura can target you (an aura enchanting a player, "target player"), your own panel at the bottom can be clicked like the others'.

### Changes
- Changed the mana orbs, counters and commander damage on the plates: each group sits in one frame that grows with it, in a fixed place, so they stay where the layout edit mode put them.
- Changed known cards on a library to show large and sharp on hover.
- Changed card highlights to a border only, without a glow around the card.
- Changed Blasphemous Act to show only its pentagram wipe, slower (about 3 seconds).
- Changed a deck's art to use the printing chosen for its icon card.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed cards conjured in the FX Studio not playing their own effects (signature looks, triggers, drains, draws, Treasures, counterspells): they now play as in a game.
- Fixed the black hole that swallows a card being cut off at the card's edges.
- Fixed the deck overview's brackets missing when the deck screen opened before the connection to the server was up.
- Fixed card data and pictures from Scryfall failing when many were asked for at once (they are asked again after a moment).
- Fixed the client hanging after many effects (effect loops kept running after their node left the table).
- Fixed Abort game crashing the window of the player aborting.
- Fixed watching a game being refused after an earlier attempt.
- Fixed a click on a creature in a player's target panel choosing the player instead (Meteorite).
- Fixed cards under a window reacting to the pointer.
- Fixed a card picture that can't be found: a red X now stands in its place instead of an empty frame or a crash.
- Fixed chosen targets disappearing from the target zoom.
- Fixed the reveal window's header bar running past the window's right edge.

## Version 2026.10.22.1944 · October 22, 2026
### New
- Added effects from the card review of the 300 most played cards and 99 most played commanders: a mana swirl in their colors for mana rocks and mana creatures, a glow on commanders' triggers, glints flying to your hand for draws, the blood drain for life drained or paid, gold coins flying to new Treasures, leaves bursting from lands fetched onto the battlefield, a ripple from the caster's portrait for wave spells and a dust burst for tokens rising.
- Added real runes to the effects, spelling words in Elder Futhark: the counter rune reads Denegatum (Negate: Negatum, Mana Drain: Exhaurio), a global enchantment's circle Incantatus and its name, Rhystic Study's stream and Reanimate's circle their names, and both table floors Magic the Gathering Commander.
- Added Blasphemous Act's own effect: a burning pentagram lights up in the middle of the table, then its circle expands as a ring of fire and burns each creature it reaches.
- Added effects of their own for more of the most played cards: Reanimate, Animate Dead and Victimize (the table darkens, crooked black runes, souls trailing smoke stream out of the graveyard and swirl into a large image of the creature), Vampiric Tutor (a flock of small blood-red bats over the library), Gray Merchant of Asphodel and Exsanguinate (every opponent's life pulled in streams of blood), Craterhoof Behemoth (the table quakes, a shockwave rolls out bending the table, dust behind it), Swords to Plowshares (golden motes rising into the player gaining the life), Rhystic Study (a stream of glowing blue runes into your hand), Cyclonic Rift (a blue vortex; overloaded, a storm vortex in the middle sucking everything in) Teferi's Protection (a time bubble over your side, your permanents shimmering out), Sol Ring (a golden filigree ring spinning before a sun), Dark Ritual (a smoky black rune and three big black mana orbs), Mana Drain (the countered spell's mana flowing to its caster), Goldspan Dragon (the dragon entrance in gold) the token doublers Doubling Season, Anointed Procession and Parallel Lives (each copy sliding out of the original in a mirror flash), Blood Artist (blood brushstrokes across the screen), Edgar Markov (its Vampire tokens out of a flock of bats), Mirkwood Bats (a bat flitting to the opponent) and Chaos Warp (a red vortex crackling with red lightning).
- Added Demonic Tutor's own effect: black smoke over the library, two red demon eyes opening in it, and the card found rising wrapped in black flame (Diabolic Intent a smaller version).
- Added a Card review tab to the FX Studio with the new shared effects, and its Used by list now shows every card using an effect (built in, saved in the Card Workshop or chosen in the card review).

### Changes
- Changed the counter effect: the countered spell is pulled to the front of the stack (it was hidden deeper in it), hit by the countering card's look (a blue rune circle; Counterflux's red and blue lightning shredding it; Dovin's Veto's blue hand flicking it away), then it dissolves into smoke in its own colors.
- Changed the stack size per card as decided in the card review: the small stack for spells with a target or an effect of their own, the large one for counterspells.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty

## Version 2026.10.22.1332 · October 22, 2026
### New
- Added a loading screen at the start of a game: a wallpaper with a gold bar filling up while the pictures of every deck's cards, every commander and the tokens those cards can make are fetched, so drawing and every play show at once (your own cards are kept ready in memory, the others on disk). It lifts when everything is there; a Continue button appears if it takes long, and the rest keeps loading behind the table. The game waits behind it: the dice roll, the first hand and the mulligan question come once you are in.
- Added a connection box at the top of the game: "Connection lost · reconnecting…" while it retries, "The server can't be reached" after a few tries and "The server isn't answering" when it stays connected but silent, each with a Leave game button; and "Signed in from another window" when the same account logs in elsewhere (that window has the game now).
- Added an effect for cards coming back from a graveyard (Meren's trigger, Raise Dead, a reanimation): the card rises out of the pile and stays large for a moment with what brought it back written under it (also when the trigger resolved by itself), then goes to the hand or the battlefield; creatures with rising souls, lands with earth and dust, spells with blue-white light, other permanents with gold motes.

### Changes
- Changed the AI to not cast an X spell for X = 0 (it did nothing), and to keep a helpful aura in hand rather than put it on an opponent's creature.
- Changed the AI to use an idle planeswalker's plus ability in its second main phase (Daretti stood idle with an empty hand).
- Changed discarded cards to appear on the graveyard pile when they land there (they showed there while still flying).
- Changed the target zoom to show your own creatures in the big frame at the top when only yours can be chosen (equip, an aura or pump for your creature); they were small at the bottom.
- Changed a long title in the choice window ("Select a card to discard · End of turn: …") to end in "…", the whole of it when you point at it (it was cut off mid-word).
- Changed the AI to skip pointless attacks: no attack into a blocker that survives it and stops all its damage, unless the attacker has an attack trigger or tramples over (it waits, or attacks a more open player instead).
- Changed the AI to count creatures that deal damage equal to their toughness (Felothar's defenders) when it attacks into them or blocks with them (it attacked into them as if they dealt nothing).
- Changed the AI to equip a creature that can attack this turn instead of one that just came onto the battlefield.
- Changed creatures that deal combat damage equal to their toughness (Felothar's defenders, Doran) to show their toughness in green in the power's place during combat, and the block preview to count it ("nobody dies" before).
- Changed damage numbers on a player to fan out a little to alternating sides as they rise, so several hits in a row no longer cover each other.
- Changed the AI to chump-block a big attacker (5 damage or more, no trample or menace) with a spare cheap creature (a token, a 1-mana 1/1) when it has two or more of them: a 1/1 Soldier token is worth 7 life.
- Changed identical creatures (eight Soldier tokens) to share one slot in the attack, block and target windows: a fanned pile with its count; attacking or blocking ones split off.
- Changed spells with an effect of their own (Wrath of God, Damnation, Toxic Deluge, Star of Extinction and the ones chosen in the card collection) to use the small stack, so the large stack window doesn't cover the effect.
- Changed the target window's top area to a framed box like its banner, starting lower when it shows no player panels (it was too tall and faded out on the right).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed spells and abilities on the stack not showing in the target window when they can be chosen (Nimble Obstructionist's cycling trigger, counterspells): they now appear in its top band, as large as creatures.
- Fixed a card in the tucked hand staying enlarged or half turned after the pointer left it; the hand hover was rewritten so every card always returns to its place and size.
- Fixed a bug where choosing an opponent's planeswalker (or battle) in the attack zoom attacked the player instead: the player's panel caught the click.
- Fixed a bug where a 4-player game was stopped as a draw when the AI ran out of memory planning a turn on a crowded table (Daretti, Scrap Savant with Liquimetal Coating): it now tries at most the 20 most valuable targets of each ability.
- Fixed a bug where ninjutsu could never be used: after blockers are declared on your turn, the game now waits for you when a ninjutsu card in your hand can be used (an unblocked attacker), and the card lights up in your hand.
- Fixed a bug where a 4-player game could end as a draw with everyone alive: Protector of the Wastes failed every time a creature entered, and the server stopped the game after too many errors; a card's broken trigger can no longer end a game.
- Fixed a bug where the commander tax label was hidden under some commanders' cards.
- Fixed a bug where the mana streams started at the mana orbs on your plate instead of at the lands that were tapped.
- Fixed a bug where a card you pointed at in the tucked hand rose and then slid half back in when the table updated, and where a card cast or discarded while pointed at stayed stuck where it was.

## Version 2026.10.22.0118 · October 22, 2026
### New
- Added themes in Settings → Display → Theme (and Profile → Look): Dark stone (the look so far, the default) and Light stone: a calm, sharp native-4K limestone floor with a gothic rose window carved into its middle (rings, twelve pointed petals, a quatrefoil, angular runes, laid in with aged gold and a faint steady golden glow, turning very slowly, centered on the players' axis in a duel), every frame, plate, ring and label drawn as a single thin line in limestone and aged gold, the windows' insides the floor's own stone, and carved stone icon buttons (menu, bug report, log, chat, close, the static effects "i").
- Added three families of creature hit sounds, each in four weights by the damage and three takes that rotate so hits in a row never repeat: meaty (a swing, the crack, a deep body, drips), metal for artifact creatures, Golems, Constructs, Knights, Soldiers, Warriors and equipped creatures (steel on armor: a deep ringing strike, a blade scrape, a little wet), and bone for Skeletons, Zombies and creatures with power 8 or more (a punch, bones cracking, a wet crunch); all from natural recordings.

- Changed the layout edit mode to start with nothing to move: Ctrl+click a part to pick it (its frame shows), drag it; Ctrl+click it again to let go (every part was covered in frames before). Its Into view button brings every part that lies off the screen back onto it, picked to move on.

### Changes
- Changed a Treasure's arrival to a painted cascade of a hundred coins pouring onto it and heaping up (single coins falling before).
- Changed the graveyard's picture (on its pile, and one in its window behind the cards) to a painted gothic gravestone with moss and roots (drawn little tombstones before).
- Changed the players' names to be movable in the layout editor (they stayed under the life total before).
- Changed the stack window to come as one piece: its card appears in it together with the frame and stays locked in it (the card glided over from the hand and slid around inside before); it stays in the middle and only steps aside from what the spell or ability can aim at (its targets, or what you can choose while choosing): its cards to the nearest clear place, the text side left of them, or right of them when there's no room on the left, and the small stack when the large one would still cover a target (before, it stepped aside from every creature, and anything aiming at your things always showed small).
- Changed declaring blockers to fade your creatures that can't block any of the attackers (a flier and they have neither flying nor reach ...), a red outline while pointed at, why in the tooltip (they looked like the others before).
- Changed a long message across the middle ("Arvad the Cursed can't block that") to a smaller size, so it stays on the screen (it ran off the edges before).

- Changed one spell hitting many (Blasphemous Act, a sweeper's damage to each creature) to play its hits overlapping, each a moment after the one before, the whole run in about 2.5 seconds (each waited for the one before to finish).
- Changed autopay to tap a land wearing one of your Auras (Squirrel Nest) last of all, after mana creatures (it came before them).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where parts moved in the layout edit mode (the mana orbs, counters ...) jumped back to their old place when the table was drawn anew or their column on the plate re-arranged itself (a part shown or hidden, a counter added): their nudge is applied again each time.
- Fixed a bug where the big card preview could be blurry, most at 4K, after many cards had been on the table (it enlarged a small copy of the picture); it is never drawn larger than the picture itself now.
- Fixed a bug where the zoom's emblem (the lightning bolt when choosing a target or player) hid under the banner and its Whole table button: it sits below the banner now.
- Fixed a bug where a hit on a player could show two numbers on their portrait (the hit's red one and a green or second red one from the table's update), and lifelink two +N: each life change now shows one number, and the total is the game's own.
- Fixed a bug where "… can't block that" stayed across the middle of the screen long after the blocks: it fades out by itself.
- Fixed a bug where discarding (Sidar Jabari's draw-then-discard, the end of turn with more than seven cards) opened an empty "Choose a target" zoom while the request sat in the decision panel: your hand now opens in the choice window, several cards picked at once when more are asked, with why in its title (the card and its text, or the end of turn's hand size).

## Version 2026.10.21.1730 · October 21, 2026
### New
- Added a "Usable now" row to the attack and block zooms: your permanents with an ability you can use right now (mana there, untapped for a tap cost) that aren't in the zoom already, so combat tricks on the table aren't hidden; the opponents' permanents with an ability they might use small in a row above their creatures, to point at.
- Added an effect for gaining life: green motes with glowing trails curve from what gave it to the player's portrait, then a warm bloom rises there with rings drifting up and sparks lifting; bigger the more life.

### Changes
- Changed the Blocks overview on the table to open by itself only as the combat damage starts, for about 2.5 seconds before the hits play, then fold into a Blocks button (a click opens it again); it no longer stays open while blockers are declared.
- Changed discarding several cards to overlap: each next card starts sooner after the one before, the more there are (it waited for each to land before).
- Changed the artifact and enchantment rows at 3-4 players to one row (artifacts left of the middle, enchantments right; one kind alone gets the whole row), piles peeking out from under each other like the lands when it is full (they wrapped into rows piled on top of each other before).
- Changed a duel's artifact and enchantment areas to give each pile of tokens (Treasure, Food, Clue) its own room, laid out in rows like the creatures and lands, smaller when crowded (piles fanned over their neighbors before).
- Changed damage and life numbers to grow with the amount (a point small, ten and more big), and creatures' hits to sound deep and meaty, heavier the more damage they deal: a swing through the air, the crack of the hit, a full low body and a short drippy splatter, in four weights (1-2, 3-5, 6-9, 10 and more), from natural recordings (punches before).
- Changed an opponent's spell or ability aimed at you or your permanents (Reclamation Sage's trigger) to show in the small stack, so what it aims at stays in view (in testing).
- Changed many things going on the stack in a row (storm copies, a wave of triggers) to show for less each, the more come at once (down to a fifth), so a burst doesn't crawl.
- Changed a crowded battlefield (yours, the one across) to scroll sideways, as its scrollbar runs, in as many rows as fit; cards cut by the edge show faded; the left and right seats scroll the same way along their turned boards; crowded rows never overlap any more, they scroll instead (it scrolled up and down before, and showed half cards).
- Changed creature piles to hold four side by side per layer (three before).
- Changed the attack zoom to show the opponents' planeswalkers and battles too, to attack them.
- Changed the Blocks window (blockers declared) to move when dragged by its title, so it can be put off creatures you want to use.
- Changed the graveyard, exile and reveal windows to the shared window style: a header bar, a close button (✕) in its corner (Close before); the graveyard's burial ground clearer behind the cards.
- Changed the scry and surveil windows to the shared window style: a header bar with Done, the rows named after where the cards go (on top, under, into the graveyard); scry: while you drag a card toward a row, a faded copy sticks out of the library, tilted, at its top or bottom; surveil: your graveyard stands at the end of its row and lights up as you drag toward it. Their cards are sharp at any size.
- Changed the battlefield view (a click on an opponent's portrait) to show their side as it lies: lands farthest, artifacts on the left and enchantments on the right between, creatures nearest you; a close button in its corner.
- Changed declaring attackers in the zoom: Done in the banner, an opponent you can't attack greyed with the reason (a red glow before), their creatures larger.
- Changed blocking into one window for the blocks and their outcome: a Blocked window with every fight (each attacker over its blockers, several fanned) and an Unblocked window with the attackers getting through and their damage, each lane says what dies (☠) or what damage gets through (trample too), your free creatures wait below, and the banner sums it up (blockers lined up under the attackers before).
- Changed the decision windows (choose a player, a mode, yes or no) to the shared window style: a header bar with the question and the card asking, Look at the table as a button in it; choosing a player shows a tile per player with their portrait and life (name buttons before).
- Changed the zoom (choosing a target, attackers, blockers) to show a banner across the middle: what you are deciding, a line about it (a target: the card choosing and its text, mana symbols drawn), Whole table and the decision's own buttons; the stack window steps aside meanwhile (only a small Whole table button before).
- Changed choosing a target in the zoom to show the card that chooses on the left, framed blue, with a gold arrow toward the targets.
- Changed the AI to answer on other players' turns only when it or its things are targeted or attacked, and to make its instant-speed plays at the end of the turn before its own (it searched through every option at every priority before, which kept the table waiting).
- Changed the AI's tap-or-untap choices (Derevi, Empyrial Tactician) to tap an opponent's best untapped permanent, preferring the opponent to its right (it stays tapped longest), or its own creature that gains from being tapped (inspired, summoning sick) (it picked any permanent before).
- Changed the default table layout for 3-4 players to "Table, zooms to choose" (was "All on the table" before); a layout you picked in Settings stays.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where a card could come loose from the stack window while it was dragged: the stack's cards stay fixed to it.
- Fixed a bug where the AI attacked with its whole board into small deathtouch blockers (Hornet Queen's insects), trading big creatures for 1/1 tokens.
- Fixed a bug where a crowded battlefield's scrollbar stayed on screen over a zoom (it showed under the Usable now row).
- Fixed a bug where the stack window's frame and its cards drifted apart when the stack stepped aside from creatures it would cover: the frame now glides with its cards.
- Fixed a bug where the AI skipped blocks it needed against double strike and infect attackers (it counted their damage once and as life loss), even when the attack would kill it.
- Fixed a bug where a card's text in the preview lost a letter and showed an internal tag ("ust attack (Goblin Rabblemaster [fae])").
- Fixed a bug where the AI cast "target player sacrifices" spells (Wing Shards) at a player with nothing to sacrifice, such as a player who wasn't attacking.

## Version 2026.10.21.1229 · October 21, 2026
### New
- Added card type counts to the graveyard and exile windows: how many creatures, instants, sorceries, artifacts, enchantments, planeswalkers and lands lie there, each with its icon.
- Added an effect for permanents returned to their owner's hand (Unsummon, Cyclonic Rift and the like): the card rewinds, spinning backward on an arc into the hand with fading afterimages behind it, a ripple where it stood, sparkles and a soft glow where it lands.
- Added the battlefield zones to the layout edit mode: each player's creatures, lands, artifacts and enchantments can be moved and sized as a group (auras and equipment go with their creature).
- Added sizes to the layout edit mode: the mouse wheel over a part makes it bigger or smaller (5 % a step; right-click puts it back), kept in your layout profile.
- Added a grid to the layout edit mode (the Grid switch): a dragged part's corner snaps to it.
- Added a Resolution choice in Settings → Display (the window's size, from 1280 × 720 up to 3840 × 2160 as your screen allows; Fullscreen and Borderless use your screen's own).
- Added the layout edit mode for everyone: move the parts of the table where you want them (portraits, life, commander frames, mana, counters, conditions, piles, the turn strip, the log and more), per table layout and player count. Open it from Settings → Display (Edit layout…, on a sample table), from the in-game menu (Edit table layout) or with Ctrl+Alt+L at a table. Drag a part, right-click it to put it back.
- Added layout profiles: save several named layouts of your own and switch between them. Share one with a code (Copy code), and take one someone shared (Paste code). Codes only carry positions, nothing else.
- Added an effects button on every player's portrait ring: it opens a window with all their active static effects (their conditions, the effects of their permanents and their emblems, in the effect boxes). Esc, the close button or the button again closes it.
- Added the used ability on the stack: an ability's card on the stack shows its text lit in a gold box over the card (which of its abilities is used), and the permanent it comes from glows softly amber on the table while it waits.

### Changes
- Changed the big card preview to move to the left side of the screen when what you point at lies under it on the right (choosing a target with the arrow there).
- Changed the zoom when choosing a target: an equipment or aura shows the creature it is attached to peeking out behind it (whose it is).
- Changed the zombie's grave to look like torn earth: a pit darkest in its middle with a ragged lit lip, cracks running out through the table as it heaves, clods thrown aside and a shaded mound of fresh dirt with pebbles (a flat dark patch and mound before).
- Changed combat damage to a player to take the life off with each hit, as it lands (it all came off together after the damage step before).
- Changed the layout edit mode to move the menu and bug report buttons, the speed choice and the opponents' hand fans too.
- Changed discarding several cards at once to toss them out one right after another (each waited for the one before to land; now they follow 0.16 seconds apart).
- Changed the battlefield view to lay its cards out from the middle, growing outward like a battlefield (they started at the left edge before).
- Changed the commander frames to be a bit bigger (96 × 134, was 84 × 117); the layout edit mode makes them any size.
- Changed a long stack to recede into the distance: each older item a little smaller, closer and darker than the one before (14 triggers fit with room to spare before the screen's edge; they ran off the screen before).
- Changed the library, graveyard and exile piles to show only their card count, large and outlined, in a small plate at the bottom (they had the zone's name and a small number before).
- Removed the gold box with the used ability's text on its stack card (the source permanent's amber glow stays). Abilities can show in the large stack window instead: Settings → Display → Stack → Abilities and triggers.
- Changed a click on an opponent's portrait to show their battlefield large, laid out as on the table (creatures, other permanents, lands, in the table's card frames, short ones too), with their piles beside their plate (was a fan of their cards before). Esc, the plate or the portrait closes it.
- Changed the big card preview to float over every window with a shadow under it (a card in a window showed its preview behind the window before).
- Changed the battlefield scrollbars to sit along each board's outer edge, toward the screen's edge: under your cards and over the cards of the player across, beside the left and right seats' turned boards (they sat on the side facing the middle before). They only show when the creatures really don't fit (a little too many: the rows close up).
- Removed the gold filigree around the player plates for now (room for the layout).
- Changed the condition box to grow up to five conditions; more show as "+N more" on the last line, all of them in its tooltip (it grew without a limit before). The left and right seats' box now grows downward.
- Changed a combat too big for the zoom to scroll sideways: the cards shrink to 60 % at most, then a scrollbar under them shows the rest (they shrank to under half before and ran past the panel).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where a card on the stack stayed behind when the stack window was moved (a commander cast from the command zone).
- Fixed a bug where a commander being dragged out of the command zone showed a blurry, blown-up picture.
- Fixed a bug where a card stayed stuck mid-drag after switching to another window: it goes back to its place.
- Fixed a bug where a permanent glowed as usable when its ability had a cost you couldn't pay (Selesnya Eulogist with no creature card in your graveyard).
- Fixed a bug where the AI used Derevi, Empyrial Tactician (and other "tap or untap target permanent" effects) to untap its opponents' permanents.
- Fixed a bug where effects could stop when the card they played on had just left the table (a counter breaking on a creature that died at once), holding the table up.
- Fixed a bug where cards were drawn grainy in some places (the reveal and zone windows, the draft, the deck builder's preview, menus, avatars and effects): every card picture is now made sharp at the size it is shown.
- Fixed a bug where cards turned blurry after they grew or shrank without the window changing (the hovered hand card, a window opening, scaled frames): they are made sharp again for their new size once they settle.
- Fixed a bug where a card's art covered its name bar when shown large (the battlefield view).
- Fixed a bug where equipment and auras peeking out behind their creature, and the graveyard and exile piles, looked grainy in the battlefield view and the split view's windows.
- Fixed a bug where an opponent's floating mana wrapped into a second row or hid behind their commander card (4 players): one row now, growing toward the table.
- Fixed a bug where the players in the side slots (focus seat) showed no floating mana.
- Fixed a bug where a side slot's static effects list was cut off: as tall as its effects (three, the rest scrolls), never past the screen's bottom.

## Version 2026.10.21.0109 · October 21, 2026
### Changes
- Removed the card picture cache limit from 2026.10.21.0041: every downloaded picture stays on your disk again, nothing is trimmed (so cards never have to load anew).

## Version 2026.10.21.0056 · October 21, 2026
### Changes
- Changed the deck tags of the 60-card precons: Standard, Pioneer, Modern, Legacy and Vintage list only the decks made for them (Challenger, Modern Event, Pro Tour and World Championship decks); Starter Kits, Planeswalker and Duel Decks, Clash Packs and the like are Casual only (they were listed wherever they happened to be legal).
- Changed a constructed format's deck list to show only its own decks (all the others were greyed out at the end).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where the weekly decks (and the Moxfield lists before them) didn't show in the deck picker: they come first now, each in its own format.

## Version 2026.10.21.0041 · October 21, 2026
### New
- Added weekly decks for Standard, Pioneer, Modern and Canadian Highlander: the week's best tournament lists, one per archetype (of three lists of one deck only the best placed), up to 16 per format, ready to pick at a table and played by the bots too. They renew themselves every week.
- Added the keyword icons (the ones on the cards' badges) in front of keyword lines in a card's hover text: Flying, Deathtouch, Ward, Protection ...
- Added a click on a player's avatar (when the game asks nothing about players): an opponent's board in large (the focus seat brings it across, the split view opens their window), your own avatar your hand in large; a second click closes it.

### Changes
- Changed the card picture cache to stay under 3 GB (it grew without end): the pictures shown longest ago go first, and old copies from earlier versions of cards already downloaded anew are removed.
- Changed choices among players ("Choose a player", "Choose an opponent") to work like targets: an arrow from your plate follows the pointer and a click on a player's plate answers (the name buttons stay).
- Changed the "Next turn" button to "End turn" ("I won't respond this turn"): on your turn it ends it, on an opponent's it passes everything, their spells and abilities too, until the next turn starts; blocks are still asked (Next turn stopped whenever something was cast before). The panel says "Not responding this turn" meanwhile.
- Changed big choices (a library of 90 cards) to shrink their cards until every row fits, down to about half size (they scrolled before).
- Changed identical tokens that aren't creatures (Treasure, Food, Clue, Blood, Gold ...) to stack in piles of up to six, like lands (were laid out one by one).
- Changed rolls that keep only the highest die (Iron Mastiff attacking several players) to show every die rolled (was only the kept one); the ignored ones dim as they land.
- Changed attacks to play much faster the more attackers and players they hit (a big attack at three players up to 8 times as fast; was at most 3 times), and one source hitting each opponent hits them almost together.
- Changed bug reports to include the game's recent log lines and errors from your side (were only the game log).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where a card on the stack lagged behind when you dragged the stack window (one still gliding to its place): the window and its cards move as one.
- Fixed a bug where a board wipe's black-hole effect could stay on the table for good, its dark motes swirling on, and every later move waited two seconds for it; the same hidden race was fixed in all effects.
- Fixed a bug where drifting feathers (fliers entering) and the mana stream's stray wisps held up the next move.
- Fixed a bug where the game didn't recognize "dies" triggers from their text (a broken pattern), for the effects that follow them.
- Fixed a bug where engine marks showed in a card's hover text ("ICON_REQUIREMust attack").
- Fixed a bug where the table could stop following the game after a big turn (a board wipe with many triggers): one effect that never finished held everything after it, and the game waited for your answer meanwhile. Now nothing holds the table for more than 10 seconds.
- Fixed a bug where effect leftovers made every later move wait two seconds, so the game felt slower and slower.
- Fixed a bug where piles, commander frames and previews turned blurry after the window grew (windowed to full screen on 4K); they are made sharp again for the new size.
- Fixed a bug where the big preview of a commander or a pile card was blurry: it showed the small frame's picture blown up instead of the full one.
- Fixed a bug where tokens showed without their picture in the graveyard, exile and other card windows.
- Fixed a bug where long deck names on the deck tiles were cut off ("Creative Energy Collector's …"): they shrink to fit, and pointing at a tile shows its full name.
- Fixed a bug where a card you picked in a choice of several (from a graveyard, exile or a search) vanished from the window: it stays, at the front with a green frame, and clicking it takes it back.
- Fixed a bug where "Look at the table" at the mulligan hid your hand for good: a "Show hand" button brings the window back.
- Fixed a bug where leaving a replay while it played could hang the game: the playback, its queue and the effects still running now stop before the menu comes back (by Exit or Escape → Leave game).
- Fixed a bug where pressing Improvise (or Delve, Convoke) first left a spell impossible to finish: these may only pay after your lands, so the lands were locked out and colored mana like Organic Extinction's {W}{W} could no longer be paid. Now your lands first pay what the artifacts (graveyard cards, creatures) can't, then Improvise starts.
- Fixed a bug where the creatures in the combat window (attackers and blockers) could only be pointed at: a click now works as on the table, so you can use their abilities while you have priority (and block or target with them).
- Fixed a bug where the mana flowing into a spell held up your next move for a moment (tapping your next land, answering).
- Fixed a bug where the big picture of a card you point at in a graveyard or exile window showed behind that window.

## Version 2026.10.20.2039 · October 20, 2026
### Changes
- Changed what the effects lists beside the players show (were all lines but triggers, activated abilities and entering): locks on players, cost changes, replacement effects, anthems and granted keywords, Auras and Equipment on their creature, rule changes like "no maximum hand size", thresholds like Metalcraft, once-a-turn abilities, activated abilities that set up such an effect for a while, and now every trigger of a permanent on the table. Hidden are its own entering, the card's own text ("gets +1/+1 for each ..."), mana and other activated abilities and bare keywords.

## Version 2026.10.20.2018 · October 20, 2026
### New
- Added a Settings choice for your hand (in testing): "Tucked along the bottom" lays larger cards in a fan along the bottom edge, only their title bars showing behind your plate; the card you point at rises out whole and grows to 1.6 times its size, easy to read. Your battlefield gets the room. "Above your plate" keeps it as before.

### Changes
- Changed the turn step buttons to icons (were written names): sunrise, card draw, wand, war horn, sword, shield, impact, flag and moon, the current step glowing; point at one to see its name.
- Fixed a bug where you could send a creature to block an attacker it can't block (a flier without flying or reach); its arrow only snaps to attackers it may block, and a wrong click says so.
- Changed a planeswalker commander's entrance picture to be a little larger and hardly faded at its top, so the head isn't cut off.
- Changed the graveyard, exile and commander pictures to be drawn sharp at their size on screen (they looked pixelated in a window).
- Changed the stack window in a duel to sit in the middle of the table again (was top left), and to step aside when it would cover permanents.
- Changed the combat strip to show in duels too (blockers slid in front of their attackers there before).
- Changed lands to stay in one row and overlap when there are many (a second row of lands took the creatures' room, and their scrollbar did nothing).
- Fixed a bug where the text in the large stack window ran under the stack's cards or was cut off; it gets smaller to fit, a long name too.
- Fixed a bug where a battlefield scrollbar could stay after it wasn't needed any more.
- Changed the artifact and enchantment zone marks to engraved pictures (a gold-veined hammer with a faint gold glow, a blue crystal rune with a light blue glow), faded into the stone, fading in when the table appears.

## Version 2026.10.20.1730 · October 20, 2026
### New
- Added recorded card sounds: a booster tearing open when a Sealed pool opens and on the first pick of each draft pack; a soft card flick as the other cards make room while you rearrange your hand.
- Added the combat strip at tables of 3-4 (the table layouts): once blockers are declared, every fight shows as a pair in the middle of the table, the attacker on top and its blockers under it with a gold line between them, unblocked attackers marked, an attacked planeswalker (or battle) under its attacker, until the damage starts; the battlefields stay as they are. Pointing at a card in it shows it big.
- Added stars twinkling in the scry window's blue border, like a night sky.
- Added the big card picture when you point at a card in the scry, surveil and library order windows.
- Added an emblem on every player's frame in the zoom views: a sword on attackers, a shield on defenders and on the players you may attack, a straw target dummy on the players that are targets; your own row gets one too (a sword when you attack, a shield when you block, lightning when you choose a target). Behind the players' panels, very faded: the art of their biggest attacker or of their biggest defending creature; behind the targets, the art of the spell aiming at them.
- Added the once-per-turn mark: an effect a player has used up this turn (Gisa and Geralf's "once during each of your turns, you may cast ...", triggers that work only once each turn) shows red, "used this turn", in the effects lists until the next turn.
- Added a window to order several triggers at once: they lie side by side, numbered; drag them into the order you want like cards in your hand (the one you hold follows the pointer, the others make room; the left one resolves first) and confirm once (you picked them one at a time before).
- Changed every spell and ability on the stack to show in the same stack window, only collapsed or not: one aiming at something alone, or while you choose a target, shows collapsed (it had no window at all before); its arrow expands it like any other.
- Added a Settings choice for the stack window (Large stack window for): Small (only the small stack with its STACK shine), Abilities and triggers, Abilities, triggers, instants and sorceries (everything but permanent spells), or All. The small stack's arrow fans it out into the large window, which then stays for every spell until you fold it in again (then your setting applies again).

### Changes
- Changed the hammer and rune marks of the artifact and enchantment zones to faint gold cracks like the veins, splintering off like the stone's own cracks (were brighter drawn lines before).
- Changed the static effect lists to be the same everywhere (side slots, the quad split's column) and to leave out emblems, which show as their own small cards (they were listed twice before).
- Changed the static effects in the focus seat's side slots to the card-like effect boxes (picture, name, the whole text; were cut-off single lines before).
- Changed long stacks to pack their cards tighter so they stay in their window (seven or more ran off the screen before); pointing at one of the older cards lifts it out to read.
- Fixed a bug where a token's ability on the stack showed no picture (in the stack, its window and its preview); it now shows the token.
- Fixed a bug where a bot playing a bounce land (Selesnya Sanctuary and the like) returned the bounce land itself every time and never got ahead on lands; it now returns another land, a tapped one first.
- Fixed a bug where a bot aimed spells that remove a permanent but give its owner something (Chaos Warp, Swords to Plowshares, Beast Within) at its own permanents.
- Fixed a bug where a creature that doesn't block was covered in the fight zoom by the blockers moved under their attacker; the others now step aside, and tapped blockers keep their distance from each other.
- Fixed a bug where a bot attacked into first strike blockers that kill its creature before it deals any damage (a 6/4 into a 3/2 and a 4/5 with first strike).
- Fixed a bug where the lands a spell would use didn't light up while dragging your commander from the command zone or the top card of your library onto the table (they did for hand cards).
- Changed the combat damage numbers to sit in a dark red badge on the card that was hit (moving with it, upright on a tapped card), and the card flashes red with it (the numbers floated over the table before, often unclear whose they were).
- Fixed a bug where an attacking creature stepping forward also slid sideways (toward the table's middle) and covered the card next to it, e.g. Krenko over the Goblin tokens it just made; attackers now step straight forward.
- Changed the cards on the table and in your hand to be drawn sharp at their exact size on your screen, at 1080p, 1440p and 4K alike (small print looked blocky, above all at 4K, before); switching the resolution makes them sharp anew.
- Fixed a bug where a bot's creature forced to attack (Kardur, Doomscourge; goad) attacked a player whose blocker kills it for free while another player was safe to attack; it now picks a defender it survives, then the one with the least life.
- Changed the bots' play styles to only decide between plays that are about as good (they could make a worse play before: aggro skipped trade blocks and attacked into bad trades, control chump-blocked).
- Changed the sound of a Treasure being made to a pile of coins: a recorded coin pile with several coins jingling and clinking in it (was two short jingles before).
- Changed a player your creatures can't attack (an effect keeps them from it) to glow red in the attack view, marked "can't be attacked".
- Changed the effects that cost you something for attacking a player ("creatures can't attack you unless ...") to show as card-like boxes with the card's picture and name (were a line of red text before).
- Changed the game window to open at 1920 x 1080 (the most common screen; was 1600 x 900), and switching to windowed in Settings sizes it so (smaller on a smaller screen).
- Changed the cards in the combat strip to be larger.
- Fixed a bug where choosing whom a creature forced to attack attacks (or whom everyone attacks) showed only the players, not their creatures; it now shows the attack view with every opponent's creatures, only the players it may attack can be clicked.
- Removed the high chime (heard when a Blood token appeared, and for auras, phasing, transforming, flash and more); each of these effects now has its own, softer sound.
- Changed combat damage to play faster the more creatures deal it (as before up to three, about three times as fast at eight).
- Changed the order of triggers that can't matter to go on the stack by itself: a self-pump (melee, bushido, exalted ...) of a creature with no other trigger of its own, and triggers that all read the same (you were asked for every Goblin token's melee before).
- Fixed a bug where a trigger like Unnatural Growth ("at the beginning of each combat ...") showed an arrow to the player whose turn it was, though it only pumps its controller's creatures; it also hid its stack window.
- Changed blockers at tables of 3-4 to stay in their rows while the combat strip shows the blocks (they slid over the other rows before, so it was hard to tell what blocks what).
- Changed the fight zoom to show one line per block (there were two before).
- Changed the sound of a spell going onto the stack to be quieter (it was louder than the spell's own effects before).
- Changed the card draw and library shuffle sounds to our own recordings of real cards (were sound-pack sounds before).
- Changed the stack window's fold button: fanned out, the large window stays until you fold it in, folded in it follows your setting (it was one setting kept for good before; who had folded it in starts with Small).

## Version 2026.10.20.1230 · October 20, 2026
*Partner commanders and emblems get their proper place.*

### New
- Added a second commander frame for partner commanders (Partner, Friends forever, a Background): beside the first, with its own tax, cast with a click or by dragging it onto the table like the first.
- Added emblem cards: each emblem shows as a small card with its real emblem picture by the health and name plate (above yours, below an opponent's); pointing at one shows it big.
- Added emblems to the focus seat's side slots: a row of small emblem cards.
- Added two split views to the table layouts (in testing): the duel window with the player whose turn it is, and the other two players' boards in their own windows, stacked on the left or one on each side; click a card in a window to target or attack it, the window's player to bring them into the duel window; the windows show the cards as on the table (your reduced or full card view), exact copies in a pile, crowded rows overlapping, the cards as big as the window has room for; the player's hand as card backs and their library, graveyard and exile (point at or click the graveyard or exile to see it); counters, auras and equipment behind their host, what can be targeted (gold) and where the others point; pointing at a card shows it big; the window lights up blue while its player has priority, gold on their turn; the windows step aside while a zoom is on.
- Added a third split view (in testing): everyone's own view. Your side of the table large on the left under a gold vein, the stack window above it; every other player's board as seen from their seat (their battlefield on top, their plate and hand as card backs at the bottom) stacked on the right in turn order; their avatars down the left side with their life, the commander damage they have taken, the mana in their pool, their counters (poison, experience, energy as symbols), and their conditions (Metalcraft, the city's blessing: lit while on) and static effects as small card-like boxes, each player's own list scrolling (click an avatar to target or attack that player); your enchantments and artifacts in the bottom corners of your battlefield; click a player's window to see their board large (it grows out of the window; Back or Esc puts it back). The avatar column steps aside while a zoom is on.
- Added the other players' pointers: the card another player points at gets a light frame in their color, and while they choose a target their arrow follows their pointer (only cards on the table and the stack; your hand stays private).
- Added a "Static effects" tab to the Card Workshop (admins): tick which of a card's lines are static effects; the focus seat's side slots then list exactly those (the game's guess until then).

### Changes
- Changed emblems from text plaques under the portrait (they could cover it) to cards by the command zone.
- Changed the space around each player's portrait so everything fits at once: mana in the pool and counters next to the portrait, the conditions box and the emblems beside them, the commander frames on the other side (the opponent's now mirrors yours; nothing covers anything with a partner, emblems, floating mana and counters all showing).

## Version 2026.10.20.0122 · October 20, 2026
*A new way to see a bigger table: the focus seat, in testing. Plus a round of fixes for combat, searching your library and the stack.*

### Highlights
- Added the focus seat for 3-4 player games (Settings → "Focus seat", off for now while we test it): the table is laid out like a duel, the others wait in a slot on each side.
- Added zooms while you attack, block or choose a target: only the cards that matter, big.
- Fixed a bug where hiding the card window during a library search left only Cancel, so the spell did nothing.
- Fixed a bug where declaring your last blocker confirmed the blocks by itself.

### New
**Focus seat (in testing):**
- Added the focus seat: the player whose turn it is sits across from you, as in a duel. On your own turn the player whose turn it was stays across.
- Added side slots for the other players, at the same height on both sides: portrait, life, commander tax, and a symbol with a number for hand, library, graveyard, exile, creatures, power, artifacts, enchantments, lands, other permanents, mana available and commander damage to you.
- Added card popouts to the slots: pointing at a symbol shows those cards beside the slot, a click keeps them open.
- Added a list of each side player's static effects under their slot ("Spells cost {1} more"), up to 6 lines with a scrollbar; pointing at a line shows the card.
- Added "Show board" (or a click on the portrait): that player's board slides across from you, a gold frame growing from the slot; Esc brings the turn's player back.
- Added zooms: while you declare attackers every opponent is a panel you click to attack, with the creatures that could block; while you block only the attackers on you and your possible blockers; while you choose a target only what can be chosen, by player. "Whole table" shows everything again.
- Added zooms for watching: when others attack, the fight is shown; when an opponent's spell aims at something, what it aims at is shown.
  > *Developer's note: much of this is an A/B test for the board and the zoom. Tell us what reads best.*
- Added players out of the game leaving the focus rotation and their slot.
- Added a choice of table layouts for 3-4 players (Settings → Table layout, in testing): all on the table, the focus seat with zooms, the table with zooms, or the table zoomed only while you choose.
- Added warnings in the attack zoom when attacking a player costs something or triggers against you (Propaganda, Ghostly Prison).

**Combat and choices:**
- Added a right-click while attacking or blocking: it takes back the last selected creature, else the last declared one.
- Added "Show cards" to the decision window while the card window is hidden.
- Added casting your commander by dragging it from the command zone onto the table (a click still works).
- Added the morph and manifest reminder cards for face-down permanents (disguise and cloak use them too).
- Added a fold button to the stack window: its artwork and text side folds in, only the stack's cards stay (kept).
- Added markers on permanents that won't stay: unearthed (exiled when it leaves), temporary (Sneak Attack and the like: gone at end of turn), and undying / persist while they would still come back.
- Added lines between blockers and the attackers they block in the fight zoom, each blocker straight across from its attacker.

### Changes
- Changed the stack window to show for every spell, creature spells too (was only non-creature spells and abilities before).
- Added a gold STACK shine around every card on the stack, so it is clear even with the stack window folded in.
- Changed long choices (a planeswalker's abilities, a spell's modes) to read like the card: one under the other, the loyalty cost in its badge, the text wrapped (was one long line each before).
- Fixed a bug where a creature spell whose text mentions a target later (Sparkshaper Visionary) got no stack window.
- Changed arrows to draw above the cards (they were under the bigger ones before).
- Changed crowded battlefield rows to shrink their cards, lands too (they slid over each other before).
- Changed attackers with their blockers to push apart instead of overlapping neighbouring pairs. A combat too wide for the screen gets smaller cards so every pair stays in view.
- Changed the stack window's fold button to a gold arrow in its title bar, where the artwork and text side meets the stack's cards.
- Changed a running game with no human player left to end after one minute (was three minutes before).
- Changed the Cancel skip button to always show while a skip runs.
- Fixed a bug where the defending players' panels in the fight zoom stayed put while their blockers moved under the attackers, so a blocker could look like another player's (the panel now widens with its blockers).
- Changed long card names on the reduced card view to get smaller so they fit (they were cut off with … before; only very long ones still are).
- Changed attacking creatures to charge all the way to what they hit, the player across the table too (was a short lunge of at most a card's length before).
- Changed the zoom to step aside for the whole table during combat damage, for effects that aim at nothing, and for a moment whenever a card it hid leaves the table.
- Changed the zoom's player columns to stay in turn order whoever attacks.
- Changed the attack zoom to show all of a player's creatures, tapped ones too (was only untapped ones before: an untap trick could surprise you).
- Changed the side slots' card popouts to show over a zoom's big cards.
- Changed morphs and manifests on the battlefield to show only the reminder card's art in the small frame.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where Golgari Signet and other mana-only permanents glowed as if you could use them.
- Fixed a bug where a card flickered within one moment (Soul Herder) came back too large.
- Fixed a bug where the stack window followed the mouse after a drag was released elsewhere.
- Fixed a bug where finished games whose player had left stayed in the server's memory.
- Fixed a bug where "Choose how much mana to pay" (Minds Aglow and other join forces cards) offered up to 2147483647 instead of the mana you have.
- Fixed a bug where the server ran out of memory late in long 4-player games and everyone was disconnected: the AI now simulates at most 2000 moves per decision (500 when memory runs low; was 5000).

### AI opponents
- Improved responses: the AI uses a pump in response only when your spell threatens that creature and the pump protects it (no more Cloudgoat Ranger pumps in your main phase).
- Improved equipping: the AI equips each piece of equipment at most once a turn, and doesn't move it away from an untapped creature (0-mana equipment no longer wanders over four creatures before an attack).

## Version 2026.10.19.2041 · October 19, 2026
*Smarter AI in combat, choosing several cards at once from your library, and dice that really come to rest flat. Plus a batch of fixes from your bug reports.*

### Highlights
- Added a multi-pick window: "up to two lands" searches (Myriad Landscape) pick each card with a click.
- Added recorded dice sounds: every bounce of a die clicks.
- Fixed a bug where dice looked like they stood on an edge after a roll.
- Improved the AI: it no longer attacks into blocks that kill its creature for free.

### New
- Added a multi-pick window for choices of several cards: a click picks a card, which moves to the front with a green frame, and the rest stay to pick from.
  - **Ctrl+Z** takes the last pick back; clicking a picked card takes it back too.
  - **Double-click** a card to pick it and confirm right away.
  - **Done** stops early with fewer cards (as "up to" allows).
- Added card-name suggestions: typing a card's name offers real cards as you type (season background, bot portraits, live lab, FX Studio, FX Lab). The season background and bot portraits then offer every artwork of the card.
- Added recorded dice sounds: a click on every hit with the table, the edge of the screen or another die. Harder hits are louder.
- Added patch notes: on the download page and behind the new button in the game's bottom bar.

### Changes
- Changed the dice view to look down at 80° (was 65° before).
  > *Developer's note: from the old angle, the face next to the top one faced you more than the top face itself, so a die lying flat looked balanced on that edge.*
- Changed dice to lie still only when flat within 2.6° (was 6° before). They tumble until they really lie on a face.
- Changed a settled die to slide flat to its place (before, it hopped there and tilted its number toward the camera).
- Changed the duel's stack window to be 30% smaller and sit at the top left.
- Changed the version label to sit above the credits line, clear of the menu buttons.
- Changed blockers on the side seats to stand above every card on the field during combat (they slid under other rows before). This is a first step: they can now cover the attackers, and a better view is coming.
- Changed the selected card in a card picker to a green frame (was gold before, too close to the gold glow of cards you can choose).

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where a land sacrificed by its own ability (Myriad Landscape) stayed on the table as a picture after use.
- Fixed a bug where "up to two" library searches let you choose only one card.
- Fixed a bug where the equip icon still showed on equipment that was already attached.
- Fixed a bug where the mana payment preview ignored cost reductions.
- Fixed a bug where looping sounds (a zapping noise) kept playing when they were meant to play once.
- Fixed a bug where some menu icons were blank in the downloaded game.

### AI opponents
- Improved attacking: the AI no longer attacks into a block that kills its creature for free. It checks every block of one to three creatures, and counts deathtouch blockers as lethal.
- Improved activated abilities:
  - The AI uses effects that last only this turn when they can matter (in response, or in combat after blocks).
  - It no longer gives a creature something it already has.
  - It uses abilities that cost a card at most once a turn, and others at most 4 times a turn.
  > *Developer's note: this stops the AI from discarding its hand for indestructible, or spending all its mana on the same ability.*


## Version 2026.10.19.1749 · October 19, 2026
*This is a big one. Seasons arrive with points, standings and scheduled rounds. Bot turns now play at a human pace, combat is staged as a face-off, and almost every keyword and mechanic in the game gets its own look on the table.*

### Highlights
- Added Seasons: join one, earn placement and bonus points in your games, follow the standings and play organized rounds of Swiss duels or Commander pods.
- Changed bot turns to play at a human pace (they used to rush by before). Bots now pause before each play and hold their spells on the stack with target arrows so you can follow along.
- Changed combat into a face-off: blockers stand across from their attacker, and damage lands one hit at a time.
- Added animations for more than a hundred keywords and mechanics, from flying and trample to storm, the Ring, Sagas and dungeons, plus 373 new gold keyword icons on cards.
- Added crowded-battlefield handling: identical creatures pile up, then cards shrink, then rows scroll.
- Added condition boxes that track Delirium, Threshold, Metalcraft, Ferocious, Coven, Ascend and day/night, and light up cards whose condition is met.

### New
**Seasons:**
- Added a Seasons screen with standings and avatars, a bonus column that opens up by kind, each game with its points and replay, and the season's artwork.
- Added seasons for any format. Admins create them, players join, and a season stays open.
- Added per-season scoring: placement (4/3/2/1) or win 3 / draw 1 / loss 0, plus bonuses picked from a catalogue (first blood, saved by, commander cast three times, commander kill, commander slayer, low budget, alternate win, underdog, fast win, flawless, comeback, mulligan hero, combo penalty). Each bonus is worth -10 to +10 points.
  > *Developer's note: Games remember what happened in them, so when an admin takes a bonus out, the points it gave are removed. A newly added bonus counts from then on.*
- Added a vote after each season game for who "saved" the table.
- Added a season choice to Quick Play and Create a table (seasons of that format), and buttons to start either one straight from the season. Only members can sit at a season table, and its players join the season.
- Added Edit season for admins: name, artwork, bonuses and their points, and the fast-win turn. Each season's button shows its artwork fading in.
- Added season rounds: an admin starts Swiss duels (with byes) or Commander pods of up to four, paired by standings. A round is either manual (one player opens the match table, the others are notified and join) or scheduled (tables open at a set time). Only the paired players can sit at a match table.
- Added a season match invitation window with the season's art, the round, the players' avatars, and Later / Join the match buttons.
- Added bots to the standings (marked as bots), and season replays are now kept and labeled.

**Keyword and mechanic effects:**
- Added combat keyword looks: a flying arc and swoop, reach arrows (archers) or webs (spiders), trample footprints with stampede dust, first and double strike slashes, deathtouch rot with a black-green withering death, lifelink streams with +N, glowing menace eyes, a vigilance gleam, an indestructible golden clang and a stone edge for defender.
- Added defensive keyword looks: a ward rune ring that flares when its cost is paid, a protection halo and bounce, a prevention mist, a shield counter that cracks into shards, regeneration motes with a green bubble, a snarling ghost bear for umbra armor, and a phasing ghost.
- Added speed and timing looks: a haste dash-in with red crackle, a flash blink, split second chains, a ninjutsu smoke bomb, dash (gold afterimages and a swoosh back to hand) and blitz.
- Added counter and mechanic looks: +1/+1 counters (green), -1/-1 counters (always purple, with ooze drips for infect), tokens condensing out of motes, equipment and aura streaks, prowess, landfall, a dies ghost, poison drops and a cascade fan.
- Added a storm look: one lightning strike per copy. The bolts get thicker, branch more, fan out wider and shake harder as the count climbs.
- Added everyday action looks: counterspells (a ward rune coming down in blue bloom), exchanges of control, fights (both creatures lunge and clash), mill (cards flutter into the graveyard trailing blue-black smoke), reveals, library searches (the library fans open and the found card rises to the hand) and a quick shuffle riffle. Library effects use the owner's real sleeves.
- Added token and casting looks: Clue, Food and Treasure, proliferate, persist and undying ghosts, flashback flames, cycling, kicker rings, crew (the vehicle wakes up) and the initiative's torch banner.
- Added looks for exalted, annihilator, battle cry, myriad, transform, day/night, mutate, face-up turns, explore, connive, convoke, delve, foretell, suspend (the last time counter chimes), Blood, energy, experience, the Ring (a burning eye and a bearer outline), monstrosity/adapt, evolve, mentor/training, extort, unearth, embalm/eternalize, madness and overload (small red bolts shooting out of every permanent it hits).
- Added looks for populate, amass, afterlife, discover, rebound, buyback, living weapon, reconfigure, exploit/devour, casualty, squad, backup, vanishing/fading, plot, heroic, constellation, goad, incubate, role tokens, Map tokens, suspect, collect evidence, case solved, craft, cloak, offspring, gift and saddle.
- Added a painted scroll for Sagas (with their art), and venture into the dungeon now shows the real dungeon card with a torch moving from room to room.
  > *Developer's note: Every one of these effects follows one written style (wisps, trails, bloom, dust, curved paths) and reuses shared pieces like the lightning and drain effects, so the whole table feels like one game.*

**Table and UI:**
- Added 373 full-color gold keyword icons, drawn over the card frame. The game now recognizes every keyword on the icon sheets.
- Added condition boxes: each player gets a box listing the conditions their cards care about, with a count (Delirium of 4, Threshold of 7, Metalcraft of 3, Ferocious, Coven, Ascend of 10 and the city's blessing, day/night). Each condition has its own symbol. A card shows that symbol among its keyword icons and glows gold while the condition is met, and the active line of its text is lit in the card preview.
- Added zone slides: a card leaving the table or the stack slides onto its graveyard, exile, library or hand. A reanimated card starts from its pile, and a resolving permanent spell glides from the stack to its spot on the table.
- Added highlighting for legal choices when you pick from a set of cards (a library search, Satyr Wayfinder's reveal): the ones you can choose glow gold, and the rest are dimmed and can't be clicked. If the library gets shuffled afterwards, the cards you can pick are sorted first.
- Added a summoning sickness option under Settings → Look: drifting Z's (default) or a mist flowing over the art. Creatures already on the table switch right away.
- Added a Turbo speed setting with no pauses at all. Your saved choices still apply.

**Card Workshop and FX Studio (admins):**
- Added the Card Workshop, which goes through cards one at a time (from a deck, decklist, set or Scryfall search). It covers review status, artworks, entrance effects (including "None") and each ability's look, with live previews on the table behind it.
- Added Logic settings per card that now affect games: Always ask, Auto-resolve ("may" questions answered by their outcome, your own triggers without targets resolve by themselves), good or bad for you, and a default answer per effect (a target rule, maximum X, a mode). The server answers these for your own spells and abilities and logs the answers. Full control still asks you everything.
- Changed the FX Lab into the FX Studio, where effects and their color, path and sound variants are reviewed. Its tags decide which card gets which effect automatically.
- Added UI Review for admins: a recorded table you can view from every seat, with switches that put condition boxes, monarch, poison, floating mana, crowded boards, full hands, the stack window or a reveal on the table.

### Changes
**Pace and stack:**
- Changed bot turns to start after their banner, pause briefly at each step and before each play, and hold spells and abilities on the stack with growing target arrows before they resolve. Their attacks and blocks are held a moment too, and all of it scales with the speed setting.
- Changed the game to wait until an effect has finished before starting the next action, for at most 2 seconds and never at Turbo (the next action used to start right away).
  > *Developer's note: Bot turns used to rush by faster than anyone could read them. Now you get roughly the time a person would take, and Turbo is there for anyone who wants the old speed.*
- Changed the turn banner to last 1.5 seconds.
- Changed creatures that die together (in one combat, from one board wipe) to play their deaths at the same time (they played one after another before).
- Removed the stack window for creature spells. The card still waits on the stack so it can be answered, then its entrance plays.
- Changed a commander's triggers to wait until its entrance art has left the table.
- Changed the stack window to step aside while targets are being chosen and return once something answers. A targeting spell shows no frame until its target is picked.
- Changed the stack window to show the artwork of the exact printing that was cast (it showed Scryfall's default before).
- Changed instant and sorcery effects to start at the caster, and permanents' abilities to start at the permanent, including their damage.
- Improved picture loading: card art now loads as soon as the game sends it, so a bot's spell already has its art when it appears.

**Combat:**
- Changed blocks into a face-off: blockers stand across from their attacker, joined by short tethers.
- Changed combat damage to land one hit at a time, with each creature slamming into what it hits and playing a sound that fits its look.
- Added a red toughness number that drops as a creature takes damage.
- Added a blue pulse for attack and block candidates and a red glow for the ones you've chosen.
- Changed attack arrows to show during the attackers step (in duels too). Once blockers are declared, a blocked attacker's arrow only shows while you point at it, and all arrows hide while hits are playing.
- Removed the attack arrow in duels when it would only point at the one opponent.

**Table and UI:**
- Changed crowded creature rows to stack exact copies (same name, stats, tapped state, sickness, counters and abilities) into piles of up to nine in layers, then shrink cards to 75% at most, and finally scroll (cards only squeezed together before). Creature and land piles keep a normal gap from their neighbors.
- Changed condition boxes in 3-4 player games to sit next to each player's commander card.
- Changed the 4-player side seats to mirror each other, with counters and floating mana beside the commander card toward the middle (they were cut off at the screen's edge before).
- Changed the decision box to stay in its corner while you point at targets on the table. It only moves to the middle for questions without targets (choices, numbers, yes/no).
- Removed the reveal window for your own cards (the choice already shows them). A choice now closes an open reveal, and a yes/no question about revealed cards moves it aside.
- Changed choices among up to 10 cards (a graveyard, Satyr Wayfinder) to open a window sized to its cards, with the cards as large as fit.
- Improved the cogwheel and bug buttons: their gold symbols now fill the buttons and brighten when you point at them.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where autopay answered an "add one mana of any color" question with White on its own (Painted Bluffs). The color the payment needs is now kept, and a color question after paying with an ordinary land is left to you.
- Fixed a bug where multikicker and other repeated costs offered more repeats than your mana could pay (Marshal's Anthem), and the picker now adds up the total correctly, e.g. {1}{W} x 3 = {3}{W}{W}{W}.
- Fixed a bug where re-seating at a table left condition boxes and scrollbars behind, and where the crown on a removed player plate caused an error.
- Fixed a bug where a card's choice saved in the Card Workshop fell back to automatic. Saving now confirms once the server has it.

### AI opponents
- Changed bots to take their turns at a human pace (see Changes) and removed the effect speed-up they used when they fell behind.


## Version 2026.10.18.1740 · October 18, 2026
*This is a big one. We rebuilt most of the screens around the table (decks, collection, replays, settings, drafting, tournaments, mulligans, game over), added Sealed and spectating, and spent a lot of time making the table itself easier to read: whose turn it is, what is on the stack, what was revealed and what combat did.*

### Highlights
- Added **Sealed**: open six boosters, build a 40-card deck and play it out at a table of up to 8, bots included.
- Added **spectator mode**: click a running table on the Join screen to watch the game.
- Added **a new draft pick screen** in the Arena/MTGO style, a new tournament overview and a winner's celebration at the end of a tournament.
- Added **real dice**: proper polyhedral dice models that tumble, bounce and knock into each other like real dice.
- Improved **how readable the table is**: a turn banner, visible combat damage, spells that stay on the stack long enough to read, and revealed cards that stay known.
- Added **bug reports from inside the game**: a bug button takes a screenshot and sends it to us with a short note and the game log.

### New
**Game modes:**
- Added Sealed as a new Limited table format next to Draft, for up to 8 players. Everyone opens six boosters (three chosen sets in turn, or a cube), builds a 40-card deck with the pool as the sideboard and free basic lands, then plays under the table's rule (Swiss, elimination or free play).
- Added spectator mode. Click a running table on the Join screen to watch it from the first player's seat, with all animations but no hands or decisions. A "Watching" strip has a Leave button. At a draft table you watch one of the current round's games.
- Added free play as a draft table rule next to Swiss and Elimination. It has no timer and no rounds, and each player keeps the deck they submit.
- Added a "Your deck is ready" window after a free draft. It shows your deck's colors, key cards, curve and counts, with buttons for a duel against a draft bot, a free-for-all against three draft bots, Edit deck or Later.

**Drafting and tournaments:**
- Added a new draft pick screen. The header shows the set's booster and logo, pack and pick number, passing direction, the drafters in seat order (the one passing to you is marked) and a timer ring. The pack sits in the middle, and new packs slide in from the side.
- Added a live deck below the pack while you draft. Your picks build up in columns plus a sideboard, a click moves a card between the two, and you can use the deck builder's groupings and switch on live statistics (curve, colors, card types). "Big pack" shows the pack larger, and Pick-Two shows how many picks are left in the pack.
- Added card previews on the draft screen. Pointing at a pack card makes it grow in place, and deck and sideboard cards show big in a fixed spot on the right.
- Added a new tournament screen. A strip shows the steps (Draft, Deck building, Round 1..n, Done) with the current one lit. Your own match is shown big, past rounds appear as tiles, and the standings window has portraits, gold/silver/bronze places, points and records. During deck building you see the clock and a tick for each player who has finished.
- Added a tournament winning screen with gold rays and falling sparks, the champion's portrait under a crown, 2nd and 3rd place in silver and bronze, everyone else in a row, and your own place.

**Table and UI:**
- Added turn indicators: a "Your turn" / "Mia's turn" banner with the turn number at each turn start, a gold ornament arrow bobbing over the active player's portrait, and "MIA'S TURN · 5" on the phase bar.
- Added visible combat damage. A red line flashes from each creature that dealt damage, and "−N" rises over every creature it hit, including an attacker's damage split among its blockers.
- Added emblems (planeswalker ultimates) as gold plaques beside their player's plate. Point at one to read its text.
- Added a reveal window for revealed and looked-at cards (Gitaxian Probe, reveals from a library). It opens big in the middle, titled with the source and whose cards they are. Reveals to everyone close by themselves after 4 seconds unless you point at them. Cards you only looked at stay open.
- Added memory for known cards. An opponent's hand cards you have seen lie face up in their hand fan, your own revealed cards get a "◉ revealed" tag, and cards known in a library stay known until that library is shuffled.
- Added a library view. Click a library to look through it in order, top card first, with known cards face up where they lie and card backs in between.
- Added a gold glow on your library when its top card is playable (Future Sight, Bolas's Citadel). Drag the top card onto the table to play it, like a hand card.
- Added hand reordering. Drag cards around in your hand, and the order is kept as new cards come in.
- Added a discard animation. The card lifts out of the hand (an opponent's turns face up on the way), flutters onto the graveyard and lands with a soft thud and a puff of dust.
- Added flames to mana pools. Each floating mana burns as a small flame in its color, and mana that enters the pool flares up with sparks.
- Added buttons for special actions: Delve, Convoke and Improvise while you pay, and actions such as Turn face up at priority.
- Added a pulsing gold halo behind the decision box while the game waits on you.
- Added an in-game bug button beside the cogwheel, plus "Report bug" in the main menu. It takes a screenshot and opens a window for up to 250 characters of text. We receive the picture, your note, the game log and the game's replay.
- Added the game ID to the in-game menu and the game-over window. Click it to copy it for bug reports.

**Profile:**
- Added alternate artworks for your avatar and art sleeve. "Other art…" in Profile lists every artwork of the card, newest first, and you can pick any of them.

**Admin page:**
- Added portraits (with a green dot while online), last time online, games and win rate to the accounts list.
- Added a Server tab with version, uptime, memory, running games and players online, plus the server log and a Restart button.
- Added a Feedback tab that lists the bug reports with screenshot, log and replay.

### Changes
**Decks and collection:**
- Changed the Decks screen: a click on a tile now opens the deck, and Rename / Copy / Delete moved under ⋯ or a right-click. Tiles show the deck's colors as mana symbols and a Commander deck's bracket. You can search by name or commander, filter by format and sort by recently edited, name or format. "+ New deck" and "Import a deck…" are the first tiles.
- Removed the card back setting from the Decks screen. Use Profile → Sleeve instead.
- Improved the card collection. The cards fill the width. A side panel sums up your collection and shows the selected card big, with its cost, type, how many you own and which of your decks use it. Owned counts appear as a gold ×N badge.
- Added "Import collection…", which takes a CSV file, a Moxfield link or a pasted list. Click a card in the collection to browse its printings and add it to a deck or start a new deck with it.
- Improved the deck builder layout. Cards scale (0.75 to 1.3×) so every column fits the width, stack headings are as big as fits, and the preview of the card you point at is bigger.
- Changed the stacks view to put the search on the left and the deck on the right, with a divider you can drag. The search can also go "On top", in a strip you can resize.
- Changed legality marks to a gold ✓ for legal decks and a red ✖ for illegal ones.
- Changed deck builder statistics to count the commander separately ("99 (+1 cmd.)").
- Added the bracket, the Game Changers and a Deck health guide to the commander box. Deck health checks lands, ramp, draw, removal and wipes against the usual ranges.
- Changed deck builder clicks. Clicking a search result adds it, Ctrl+click sends it to the sideboard, and Alt+click opens its options. Clicking a deck card moves it to the sideboard, Ctrl+click removes it, and right-click opens its options (art, move, remove, commander, deck art).
- Added dragging in the deck builder. Drag cards into another column, into the sideboard, or onto the search to remove them.
- Added a "Free" grouping. Drop a card into empty space to start your own column. Free columns are saved with the deck, and you can double-click a heading to rename it.
- Changed "Curve split" to show creatures on top and other spells below, per mana value. The old side-by-side version is still available as "Curve columns".
- Added an "Every art" search option that shows every artwork as its own card. Clicking one adds exactly that version, and different artworks stay separate entries, even in the saved deck file. Changing the art on one of several copies asks whether to change all copies or only that one.
- Added a "Basic lands" search filter that shows every basic land artwork.
- Added inverted filters. Right-click a filter button and it turns red: outside the commander's colors, not that color, no basic lands, and so on. This also works for the deck picker's colors, the Decks screen's formats and the Replays screen's Kept filter.
- Removed the Owned / All cards / Not owned filters for now, because everyone has every card.
- Changed Back in the deck builder to ask Save, Discard changes or Cancel when there are unsaved changes (it saved them silently before).
  > *Developer's note: Quietly saving on Back surprised more than one of you after an experimental edit. Now nothing changes until you press Save.*

**Screens:**
- Changed Replays to show each game as a tile with the winner's commander fading in, round player portraits (the winner crowned in gold), format, turns and time.
- Added Replays filters (All / ★ Kept, format, player search) and groups for Today, Yesterday, Earlier this week and Older. Unfinished games are hidden behind "Show unfinished (N)".
- Improved the replay viewer. It has new gold controls at the bottom right with a turn slider (your turns marked gold), speed buttons and Exit, plus a strip that names the game. The other players' hands show face up in their fans, the game log follows the replay, and Shift+arrows step one board change at a time.
- Changed the Settings window to be wider (1100 x 760), with big icon buttons for Sound, Display, Gameplay and Shortcuts.
- Added Settings features: a percentage and a ▶ sample on every volume slider, Mute all sound, a Windowed / Fullscreen / Borderless window choice, explanations on every page, "Reset this page" and a short "Saved ✓" after every change. In Shortcuts, a key used twice shows in red.
- Improved the login screen. A colored dot shows the server's state (green online, amber connecting, red unreachable). There is an eye button to show the password and a gold "Create an account" link.
- Changed game over to a window in the middle of the screen (it was a banner and a corner box before). It shows Victory / Defeat / Draw, every player's portrait and final life with the winner crowned, format, turns and time, and buttons for Copy game ID, Watch the replay and Back. In a match it shows the score and "Game 2 starts in a moment…". A win rains gold sparks and a defeat slowly greys the table.
- Changed the mulligan screen to "Keep this hand?" with your hand big in an arc, a short summary ("4 lands · 3 spells") and what a mulligan would cost. To put cards on the bottom, click them in the same view. Other players' choices show as tags under their names ("Kept", "Mulligan ×1").
- Changed the London mulligan to ask for the cards to put on the bottom only once you keep, so you can take another mulligan first (you had to bottom a card before mulliganing again before).

**Table:**
- Changed the stack window to about twice its old size. It now sits on top of the player frames and the log, and you drag it by its gold title bar. Point at a card in it to see the card big, or click one to target it with a counterspell.
- Changed spells and abilities to stay on the stack for a moment before they resolve (they could resolve instantly before). How long depends on your speed setting: Fast 0.9 s, Normal 1.3 s, Slow 2.6 s, Very slow 4.2 s.
- Changed the opponent pause speeds to Fast 0.35 s, Normal 0.5 s (the default), Slow 1 s and Very slow 1.6 s.
- Changed triggers to need fewer clicks (except with Full control). A triggered ability resolves without asking when you have nothing to respond with. Your own triggers that only help you or only hurt your opponents (Grave Titan, Gray Merchant of Asphodel) are confirmed for you, even when you hold responses. You still choose targets yourself.
  > *Developer's note: These only fire on their own when they have no target, no cost and no possible downside. Anything that needs a real decision still asks you.*
- Changed auto-passes to wait at least your speed setting's time, so you can see the stack.
- Added a steady glow on the cards you have picked in a choice of several (discard down to 7, sacrifice). It is green when the choice is good for you and red when it costs you something. Done only appears once the minimum is picked.
- Changed up-to choices to show Done once a target is chosen (it was Cancel before).
- Changed reveal windows to be only as big as their cards (they used the screen-sized graveyard window before). They show up to five cards in one row and more in two rows, all sized to fit without scrolling.
- Changed decision windows in the middle so you can still point at your hand cards to see them big.
- Improved the turn controls: a taller phase strip with bigger labels, the full step name ("Your turn · 12 · Combat damage") and the combat steps tinted red.
- Improved the game log: player names in gold, card names highlighted (point at one to see the card), a divider at each turn and combat lines in red.
- Improved mana pools. Your pool is wider so it no longer slips under your portrait, and opponents' pools wrap into rows beside their plate.
- Changed damage markers to sit in the card's top right corner (they covered the ability icons at the top left before).
- Changed art sleeves to a thin gold trim with a faint vignette, so they never look like face-up cards.
- Changed the dice to a real polyhedral set (d4, d6, d8, a true d10, d12, d20) in dark red with engraved gold numbers (they were built stone dice before). Other players' dice are tinted in their colors.
- Improved dice throws. Dice come in from the edge of the screen, tumble with gravity and spin, knock into each other and bounce off dice already lying on the table, then glide to their places with the number facing you.
- Changed the duel layout so lands sit a little in from the edge and tall piles no longer reach the hand. The opponent's command zone in a Commander duel moved beside their piles.
- Changed the right seat at bigger tables to mirror the left one (its piles ran into the turn controls before).
- Improved crowded hands (20 or more cards): the card you point at rises whole and its neighbors slide aside.
- Changed card texts to show symbols instead of placeholders: ✓ ✗ ⊘ ! ▶ in card hints, real dashes and bullets instead of HTML codes, and the card's name in place of "{this}".
- Changed library browse windows to open in the pile's own order (they were sorted by name before).

**Tournaments:**
- Changed Concede in a tournament match to give up only the current game, so the best of three goes on. Between games, the game-over window shows the match score, and after the match "Back to the tournament" returns you to the tournament (it went to the main menu before).
- Added a message for the winner when the opponent forfeits a match, then a return to the tournament.
- Changed Limited tables to seat up to 4 players through Quick Play, and Quick Play now takes the number of AI players you choose.
- Changed the deck you submit at a draft table to include the rest of your pool as its sideboard, so you can sideboard between games.

**Server:**
- Changed the server's memory to 80% of the machine's memory (was 70% before), with extra swap space.
- Changed games stopped by a server error to say so (they named a random winner before). Such games aren't counted in the stats.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where spells on the stack couldn't be targeted (countering a specific spell).
- Fixed a bug where aiming arrows started at the wrong card (Static Orb asking what to untap) instead of the card that asks the question.
- Fixed a bug where cards seen while searching a library stayed shown after a shuffle, and the shuffle sound didn't play.
- Fixed a bug where auto-pass treated a card as castable based on a cost reduction whose condition wasn't met (Uneasy Partings).
- Fixed a bug where spells that nobody answered (Night's Whisper) resolved before anyone saw them on the stack.
- Fixed a bug where a draft pick could be doubled: a resent pack was treated as new, so the same card could be taken twice and your picks list grew far too long.
- Fixed a bug where conceding in a tournament game closed your opponent's client.
- Fixed a bug where the "Deck submitted: waiting for the next game…" banner never disappeared.
- Fixed a bug where the next tournament game against a different opponent crashed the table.
- Fixed a bug where a single game showed "Game 1 starts in a moment" on the game-over window.
- Fixed a bug where a failed automatic login showed a half-built box over the title instead of the login form.
- Fixed a bug where the deck builder shifted sideways when its top bar got too wide, pushing Save and Submit off screen.
- Fixed a bug where an older search result doubled the deck builder's search results.
- Fixed a bug where dragging a card in the deck builder showed it full size, centered it on the pointer and left stacked columns half-moved.
- Fixed a bug where dice could come to rest on an edge or corner, and the d10 rolled on its waist for six seconds.
- Fixed a bug where card windows (reveals, an opened library, graveyard or exile) slipped under the turn strip.
- Fixed a bug where a question in the middle window also appeared in the decision box behind it.
- Fixed a bug where the game log box cut off a fourth line at the bottom.
- Fixed a bug where letter tops were cut off in windowed mode ("Owned", "Playable").
- Fixed a bug where menu, play screen and settings icons were blank in the released game.

### AI opponents
- Added bots to Sealed and Draft tournaments. They build their decks from their own pools.
- Added portraits for draft bots: a card of your choice, or by default a legend that fits their style, with any artwork through "Other art…".
- Fixed a bug where Quick Play's free-for-all after a draft didn't really seat three draft bots.


## Version 2026.10.17.1948 · October 17, 2026
*This is a big one. We rebuilt how you find and set up games, from Quick Play through tables and tournaments to drafts. We also gave the whole game a new look in dark stone and worked gold, and redesigned the battlefield for duels and 3-4 player games.*

### Highlights
- Added a new Play screen: Quick Play, Create table and Join table, with best-of-three matches, AI in any seat, tournaments, draft tables and house ban lists.
- Added power level brackets: Commander decks get their official Commander Bracket (Core, Upgraded or Optimized), shown at the table and in the deck picker.
- Added a new battlefield for duels and a matching one for 3-4 players, with gold veins in the stone, ornate player plates, a gold command zone and a stack window you can drag.
- Added a Profile window: pick a portrait from any card's art, choose a card sleeve, set the look of the interface and see your stats.
- Changed the whole interface to dark stone and enamel in gold frames (was plain panels and buttons before), with larger, easier-to-read text and HD card art everywhere.
- Added a pause menu and moved every in-game question into a central window that shows the card asking, with big − / + pickers for numbers.

### New
**Play and tables:**
- Added Quick Play, which starts a game against AI right away: pick Commander, Constructed (Canadian Highlander, Standard, Pioneer, Modern, Legacy, Vintage, Casual) or Limited, then your deck.
- Added Create table, which works the same way. Pick the format, then set it up in a framed panel: players, 1 game or best of 3, house rules or draft settings. Rules that can't apply are greyed out, with the reason.
- Added table setup: the host fills seats with AI or closes them, everyone picks a deck and clicks Ready, and the host starts the game. Commander tables seat 2-4 players. Other formats seat 2.
- Added the proper Commander duel for two-player Commander, at 40 life.
- Added tournaments at a table (single elimination or Swiss, best of three), with standings after each round. AI players play their matches too.
- Added house ban lists, chosen when creating a table. Decks are checked against them, and the list shows at the table and in the Join list.
- Added Join table tiles for every open table: the host's portrait, the format and rules, and the seats as small portraits with + for open ones. One click joins. Tables in progress are listed greyed out under "Playing now", and the list updates on its own.
- Added seating halls: a long table for 2, a square one for 3-4 and a round table for 5-8 and drafts. Each seat shows the player's portrait and a ready mark, and its tooltip shows their deck and bracket.
- Added a bar below the hall with your deck (click it to change), how many players are ready, who is still choosing, a big Ready toggle and the Start button.
- Added sideboarding between the games of a best of three, in the deck builder (40-card decks at Limited tables).

**Drafts:**
- Added draft tables: draft bots fill the AI seats, you get 10 minutes to build after the draft (decks not done by then are built automatically), then Swiss or single elimination rounds of best of three, with standings.
- Added a Quick Play draft with 7 bots. Reconnecting puts you back at your draft table.
- Added draft settings that show the three packs as real boosters of their sets. Click a pack to open a set chooser with each set's key art, logo and symbol.
- Removed the Draft button from the main menu. Drafts now live in Play.
  > *Developer's note: Drafting is now just another kind of table, so it gets the same seating, ready checks, best-of-three matches and standings as everything else.*

**Brackets:**
- Added the official Commander Bracket (2 Core, 3 Upgraded, 4 Optimized) for Commander decks, based on Game Changers, mass land denial, extra turns and how early two-card combos come together. It shows on your seat (the tooltip explains why) and in the deck picker along with the deck's Game Changers.

**Profile:**
- Added the Profile window (from the main menu, or by clicking your portrait in Play) with three tabs: Profile, Look and Stats.
- Added portraits: choose any card's art in a gold ring, with card names suggested as you type. It is saved with your account.
- Added card sleeves: classic, a plain color (W/U/B/R/G/gold with the mana symbol embossed) or any card's art in a gold-trimmed border. Everyone sees your sleeve on your library, your hand and your face-down cards.
- Added Look options for button frames, plate ornaments, keyword symbols, window style and battlefield style. They change live.
- Added a redesigned Stats page with number cards, a win/loss ring, bar charts for formats, commanders and the group leaderboard, and a table of your recent games.

**Battlefield:**
- Added the duel table: both battlefields across the full width with a vein of gold between them, player plates (portrait in a gold ring, life on a gold plaque, counters and the commander beside it), the opponent's hand as fanned card backs and large mirrored piles.
- Added separate areas for artifacts and enchantments beside the middle. Your hand peeks up from the bottom, centered on your portrait, and rises when you point at it.
- Added the 3-4 player battlefield in the same look. You sit at the bottom, the player across from you at the top and the others in the side columns. Everyone gets the same bands from their edge: lands, then artifacts/enchantments, then creatures. Gold veins meet where the stack sits.
- Added a golden command zone that shows "In play" while the commander is out and the commander tax on a golden plaque.
- Added optional Focus Rotation, which turns the table so the player whose turn it is sits across from you.
- Added gold filigree that joins each player's plate to a gold molding along the screen edge.
- Added a crown for the monarch. When the title changes hands, the crown rises over the table and moves to the new monarch.
- Added a slowly turning vortex of pale light behind the exile pile (exiled cards spin in out of its middle) and a faint little burial ground behind the graveyard.
- Added separate log and chat buttons in the bottom left. The chat is joined to the game and also shows the game's full log, combat included.

**Cards and hovering:**
- Added the other side of double-faced cards (transform, modal, meld) beside the big preview when you hover them.
- Added the real identity of your own face-down cards (manifest, cloak, morph) on hover. Only their controller is told.
- Added graveyard and exile windows: click a pile to open it, hover a card for the big preview, filter, or sort by Newest first, Name, Card type or Mana value. Pointing at the pile shows a quick peek, and a second click closes the window.

**Mana and in-game windows:**
- Added mana undo for every mana source, including filter lands and mana abilities that cost more than {T}. Whatever paid for them untaps, and Treasures come back. Use the Undo button by your floating mana or Ctrl+Z.
- Added a pause menu (Escape or the cogwheel) with Resume, Settings, Concede and leave, and Abort game. Against AI, the game waits at its next question to you while the menu is open. With other people at the table, the game goes on.

### Changes
**Look and readability:**
- Changed every button to dark enamel in a frame of worked gold, with the main action filled with gold. They are drawn as shapes now, so they stay sharp at any screen size.
- Changed every window, popup and screen to a slab of the table's dark stone in a subtle gold frame. That covers settings, decks, the deck builder, pickers, dialogs, login, stats, replays and draft screens.
- Changed the text font to a serif close to the cards' rules text (titles keep theirs; buttons were in capitals before) and raised every text size, so nothing is under 15 px.
- Changed keywords on cards to big plain icons, about twice the size (were small round badges before). They shrink when a creature has many.
- Changed card images to lossless HD everywhere, search grids included. Small card pictures (previews, deck tiles) are scaled down sharply, so rules text stays crisp (was soft before).
- Changed players with no portrait and no commander to show their deck's best creature (were initials before).

**Menus:**
- Improved the main menu with an icon and a gold diamond on each button. The credits moved behind a "Credits" link, and the backgrounds stand still (they used to pan and zoom).
- Added 15 more official Magic wallpapers to the main menu rotation.
- Changed the Play screen's choices to wide buttons with card art fading in. The connection status is a colored dot by the title.
- Changed the deck picker to a grid of art tiles with name, commander, colors and set, plus a search and color filters. Double-click a deck to play it.

**Questions and choices:**
- Changed every question to a window in the middle of the screen, with the card that asks (its picture, its name or a triggered ability's text), mana shown as symbols and bigger answer buttons. Long lists show in clear columns.
- Changed the "how many times" picker (Replicate, Multikicker) to show what you are paying, big − / + buttons and the total. + only goes as high as your mana can pay.
- Changed choosing X and splitting mana between colors to − / + buttons that grey out at their limits (number field arrows before, which didn't show the limits).
- Removed the question for additional costs you can't pay (kicker, multikicker, replicate, squad).
- Changed the stack window to a gold frame on dark enamel holding the trigger preview and the stack's cards, readable over a full battlefield. Drag it anywhere. It keeps its spot for the session, and a double-click puts it back.
- Changed spells another player is still casting (choosing targets, paying) to appear only once they are actually cast.

**Gameplay flow:**
- Changed your own creature spell alone on the stack to resolve without asking you (asked every time before), unless you have full control on or someone responded.
  > *Developer's note: Passing priority on your own creature spell was a click nobody needed. As soon as anyone responds, you get asked again as usual.*
- Changed identical lands to stack up to 4 per pile. A fifth starts a new pile.
- Changed mana streams to follow a spell onto the battlefield, to the permanent it becomes.

**Sound:**
- Changed spells and combat to +5 dB and game music to -4 dB, so effects stand out against the music.
- Removed the crickets from the forest ambience.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where Replicate's "how many times" didn't start at 0, so you could pay by accident.
- Fixed a bug where yes/no questions with the card's own answers didn't show them (Reckless Endeavor's two die results).
- Fixed a bug where autopay used a card whose own ability taps or sacrifices it to pay that ability (Dreamstone Hedron, Mind Stone).
- Fixed a bug where a draft table match's final score left out its last game.
- Fixed a bug where the game log showed internal object codes.
- Fixed a bug where Quick Play opened the deck popup on top of the game.

### AI opponents
- Added portraits for bots: a legendary creature that fits their personality, five per play style. The same bot name always gets the same face.
- Added sleeves for bots: their favorite color, or else their portrait's art.
- Changed draft table bots to get their names as soon as they sit down (the same characters play the draft). Bot-versus-bot matches are simulated so the rounds move along.


## Version 2026.10.16.2131 · October 16, 2026
*This is the first version of MTG Commander you can actually sit down and play: a four-player Commander table for our group, built on a full Magic rules engine, with AI opponents for any empty seats and an online server you can reach from anywhere. We also wanted removal and big moments to feel like Magic, so we spent a lot of this release on spell effects, sound and the table itself.*

### Highlights
- Added online play: one download, an account with the group code, and the game connects to our server at mtg.becajin.de, with an in-game update button when a new version is out.
- Added a four-player Commander table with Arena-style controls: drag cards to play them, click-to-attack and click-to-block, aiming arrows, automatic mana payment and MTGO-style priority stops.
- Added all 197 official Commander precons (165 playable), plus Canadian Highlander, Standard, Pioneer, Modern, Legacy, Vintage, Casual and Limited tables with ready-made decks for every format.
- Added a full deck builder and card collection with Scryfall search, statistics, alternate arts and collections shared with the group.
- Added booster and cube drafts with draft bots that have their own characters, followed by free play or a Swiss tournament.
- Added card-fitting spell effects: fire, lightning, ice, poison, blood, void, shadow, light, water, wind, earth, nature, claws, bites, stomps, stabs, energy beams and signature board wipes, each with its own sounds.

### New
**Online play and accounts:**
- Added accounts with login: sign-up needs the group code, the login is remembered, and you can change your password or log out from the main menu.
- Added server-side storage for your decks, settings and stats, so they follow you to any PC (only the server address and fullscreen stay per PC).
- Added a server address built into the client, with login progress, clear error messages, a 12-second timeout and a server status line.
- Added a version check: the main menu shows your client version, the lobby shows each player's version, and "New version" downloads the update, swaps it in and restarts the game.
- Added a download page for the game on the server.
- Added a standalone game download: one program with everything inside, plus a small zip with a short README for friends.
  > *Developer's note: The game started as something one of us hosted at home over Tailscale. Getting everyone onto one server with a built-in address and a one-click update was the top priority before the first real game night.*

**Lobby and tables:**
- Added a lobby with multiple tables, a list of who is online, and Leave table.
- Added seat choice: pick your seat at a table, and seat order is the turn order (AI players take the empty seats).
- Added a format choice per table with seat limits per format: two players play a duel with the opponent across the table, three sit left and right.
- Added automatic reconnecting after a dropped connection, which hands you back your running game.
- Added a Stats screen: every finished game is recorded per account (format, win, turns, commanders, players), with totals, per-format and per-commander numbers, your last 20 games and a group table of everyone's wins.
- Added a dice roll for the starting player: everyone rolls a real 3D stone d20 (yours gold-veined marble, ties roll again) and the highest roll chooses who starts; click to skip.
- Added 3D stone dice for cards that roll dice: the die rolls out next to its player.
- Added "Abort game" in the menu, which ends the game for everyone.

**Playing on the table:**
- Added drag-to-play from your hand: the held card follows the pointer, tilts with the motion, and your area lights up while a drop would play it; a plain click still plays.
- Added Arena-style combat: click creatures to select them, then click the player or planeswalker to attack (or the attacker to block); click a declared creature to take it back.
- Added curved, animated arrows: spells and abilities point at their targets, attackers at what they attack, blockers at what they block; while choosing, an aiming arrow follows the mouse and snaps onto valid targets.
- Added a blue aiming arrow for counterspells that points at the spell on the stack.
- Added automatic mana payment (on by default): colored mana first from the least flexible source, then basics, multicolor lands, rocks and utility lands, mana creatures last; hybrid and Phyrexian costs are planned too.
- Added a preview while dragging a card that shows the lands autopay would tap glowing blue.
- Added undo for a mana tap: right-click a land whose mana is still unused to untap it.
- Added a mana pool display next to each player's life total.
- Added MTGO-style turn steps along the bottom edge: every step is shown, with clickable stop markers for your turn and opponents' turns, plus the MTGO hotkeys F2-F11.
- Added an optional "only stop when I can respond" auto-pass, off by default, with a random short delay so your speed gives nothing away.
- Added automatic passing on your own abilities when you can't respond to them (for example Laboratory Drudge), even with auto-pass off.
- Added automatic answers when there is only one legal option, noted in the log ("Only one option: Zombie Token"); your own permanents and you yourself are never picked automatically for an optional choice.
- Added a stack display: the next item to resolve stands in front, older ones fan out behind it, and a list says who casts what at what.
- Added commander tracking: your commander is always visible in your panel, pulses gold when it can be cast from the command zone, and shows a TAX +N badge.
- Added commander damage chips with the enemy commander's art, orange from 10 and red from 15.
- Added player panels with avatars (commander art in a ring that glows for the active player and whoever has priority), floating life changes, a flash and a shake on damage, and hand size.
- Added graveyard, exile and library piles per player; hover shows their contents, and library cards you have seen (scry, surveil, cards put back) show face up on the pile until it is shuffled.
- Added a drag-and-drop window for scry, surveil and ordering cards on top or bottom, with your library shown beside the rows.
- Added a card fan for choosing cards from a library, graveyard or exile, with a big preview, filter, sort, scrolling and Hide; click marks a card, Confirm takes it, a double-click takes it at once.
- Added a search window for long choices such as a creature type, with the types on the battlefield as quick picks.
- Added a window in the middle of the screen for number choices (mana of any color, damage among blockers), with a running total.
- Added a window in the middle of the screen for decisions a card asks for (a trigger's "may", abilities, modes, piles).
- Added a picker with -/+ and "Pay xN" for multikicker and replicate costs.
- Added damage assignment among several blockers or with trample.
- Added cards you may play from exile or a graveyard (impulse draw, flashback, Curse of Hospitality) at the end of your hand, tagged and glowing in the zone's color.
- Added curses on the cursed player's side, tagged with who cast them.
- Added cards exiled by a permanent (such as Oblivion Ring) peeking out from under it when they can come back or still be used.
- Added the back face of transformed cards and of modal double-faced cards played as lands (Hagra Mauling as Hagra Broodpit).
- Added keyword icons down the left edge of permanents (flying, trample, deathtouch, lifelink, hexproof, ward, protection, infect, fear, intimidate and more), read from the current text so granted keywords show too.
- Added counter badges: +1/+1 and -1/-1 as one pill with the net value, icons for charge, time, lore, oil, poison, shield and stun counters, and loyalty on planeswalkers.
- Added a hover preview fixed on the right with the card's current rules text beside it and a live info panel (changed P/T in green or red, damage, counters, attachments, controller).
- Added an optional art-only battlefield: permanents show their art in a frame that follows the printed frame (split colors, gold, silver artifacts, nyx, a crown for legendaries).
- Added a NEW tag and a light sweep for cards you see for the first time, until you hover them.
- Added a "You are out" screen and a game over panel with "Back to the menu".
- Added a game speed setting (Fast, Normal, Slow, Very slow) that pauses after opponents' spells, attacks and turn starts.
- Added Cancel (Esc) during targeting and mana payment, which aborts the cast.

**Table look and effects:**
- Added an arcane stone table with a turning rune circle, seats that rotate toward the center, and a gold-on-dark interface.
- Added battlefield zones: lands at each player's edge, creatures in front, artifacts from the left and enchantments to the right behind them, and auras and equipment stacked behind what they are attached to.
- Added play animations: lands slam down with dust, creatures drop in by size (big ones shake the table), spells flare on the stack, and spells fly onto the stack from your hand or the caster's panel.
- Added mana streams: when you pay, glowing strands are drawn out of each land like liquid and pour into the spell, which charges up in those colors.
- Added keyword effects: flyers float and bob over their shadow, deathtouch leaves a skull, trample raises a dust cloud, lifelink streams light to the controller, and summoning-sick creatures are slightly grey and breathe slowly until a gleam shows they can attack.
- Added card-fitting removal effects chosen by the spell's name (Lightning Strike, Fireball, Swords to Plowshares ...), otherwise by its color: fire that burns and crumbles the card, branching lightning, ice spikes that freeze and shatter, poison that wilts the card like a plant, blood drained in twisting ribbons, a void black hole, shadow beams, light columns, water jets, tearing wind, earth boulders, crushing roots, claws, bites, stomps, stabbing blades, energy beams and five kinds of exile.
- Added color variants and flight paths (arc, lob, wave, helix, swarm ...) for spell effects.
- Added area effects for board wipes: a front sweeps the table in the spell's theme, with signature wipes for Damnation (a black hole), Toxic Deluge (black oil rain), Star of Extinction (a meteor and a tearing shockwave) and Wrath of God (a radiant entity lancing every card with light).
- Added a wave over the table in its colors when a global enchantment enters.
- Added ice blocks for stun counters from ice spells, which crack away when the stun ends.
- Added fates for players who lose: their avatar suffers whatever finished them, then stays dark.
- Added creature entrances: birds shed feathers, angels spread painted wings under a halo, demons and dragons spread their wings (a dragon's shadow sweeps the table first), zombies claw out of a grave, and large creatures crack the table.
- Added a commander entrance: its art shows large over the table for a few seconds with its name in gold, colored smoke and darting wisps.
- Added more entrances: gold coins rain onto a new Treasure, Rooftop Storm brings a thunderstorm over the table, and Sagas and Classes unroll on a parchment scroll with a stone plate showing the current chapter or level.
- Added a crystal-ball look for the scry window and a smoky one with blinking eyes for surveil.
- Added a shimmering ward over shroud permanents (and over hexproof ones when an opponent hovers them).

**Sound and music:**
- Added sound effects (earthy and low), music with crossfades, and a quiet ambience loop per game.
- Added themed spell sounds (fire, thunder, ice, earth, bites, blades), sword clashes and body falls in combat, and voices for big Dragons, Giants, Trolls and other creatures.
- Added commander voice lines, starting with Ob Nixilis, Captive Kingpin ("Pay your price"), with their own volume slider.

**Decks and collection:**
- Added a Decks screen with deck tiles (drag a card onto the art to change it), rename, copy, delete and a legality badge per deck.
- Added deck import from a pasted list, a file, or an Archidekt or Moxfield link, with one check that reports every problem at once (unknown or misspelled cards, missing commander, rule breaks); Moxfield files put the marked commander in the command zone.
- Added a deck builder with Scryfall search and filters (color, type, mana value, format, commander colors), a list or stacks view, a commander box, a curve split, a mana curve and a statistics panel.
- Added art choice per card: every printing is listed and the chosen one is saved in the deck.
- Added a warning on cards the game engine doesn't support yet, plus a "not in the game" deck filter.
- Added your card collection from a Moxfield CSV or a pasted list, with ownership diamonds under each card, an "Owned cards" search, a "Not owned" shopping list, and a view of friends' collections.
- Added a card browser for every Magic card.
- Added ready-made decks: the newest Canadian Highlander winner lists from Moxfield (daily) and current Standard tournament and popular decks (weekly), listed first at those tables.

**Drafts:**
- Added booster drafts (3 packs from any set) and cube drafts (several built-in cubes, four MTG Arena cubes, or any CubeCobra cube by link), with humans and draft bots.
- Added a pick screen with the pack, a preview, your picks by color and the clock, with Relaxed (75 s), Competitive (40 s) or no pick timer.
- Added Pick-Two Draft for 4-7 seats (two cards per pack before passing), on by default at 4 seats.
- Added draft deck building in the deck builder, with the pool, basic lands and suggested lands.
- Added play after a draft: a duel against one draft bot or a free-for-all against three, or a tournament where every human meets every other with standings after each round.

**Menus and settings:**
- Added a main menu over official high-res Magic wallpapers, with your own wallpapers or card art as options.
- Added Settings with Sound (volume per effect group), Shortcuts (every hotkey rebindable, two keys per action) and Display tabs (fullscreen, menu background, card back, art-only cards); Escape in a game opens it with Leave game.
- Added Replays: every game is recorded on the server with all hands, with the last 50 kept and starred ones for good; watch, export, import and delete them, with play, pause, turn skipping and speeds from 0.5x to 4x.
- Added an Admin page for admins: accounts, passwords, the group code and the draft bot characters.
- Added the FX Lab for admins, for trying every effect on a recorded table and choosing a card's effect, color, path and sounds.

### Changes
- Changed shortcut letters on prompt buttons to show only while ALT is held (always visible in tooltips).
- Changed card images to Scryfall's large pictures with round corners, about a sixth of the download size (were full-size PNGs before).
- Changed deck builder search results to sharper images (were small, pixelly thumbnails before).
- Changed the default search sort to color (W U B R G, multicolor, colorless, lands), then mana value, type and name.
- Changed the screen-switch sound to a stone rumble (was a zip sound before) and the draw sound to a short card flick (was a slide before).
- Changed the lobby to open on My decks when you have saved decks.
- Changed removal effects to play while the game goes on (the game waited for them before); targets stay on the table until the effect reaches them.
  > *Developer's note: Long effects are fun once, but not when four players wait on them every turn. The game now keeps going and the effect catches up with the card.*
- Changed leaving a game to be final: you concede and are not put back in on your next login; the last human leaving ends the game, and deserted games end after 3 minutes.
- Changed the X you can choose to go only as high as you can pay.
- Removed the decision cue sound, the hover tick and the cast shimmer.

### Fixes
- AI: modal spells (Blessed Alliance) are no longer cast just for their life gain while its life is fine; it keeps them for their better modes
- Skips ("My turn", End turn ...) stop when an opponent casts a spell you can counter with a counterspell in your hand and the mana for it
- AI: Selfless Spirit and the like are sacrificed only when something is about to die (a removal or wipe of the opponent's on the stack, creatures dying in combat) and worth more than it
- Best-of-3: the "Deck submitted: waiting for the next game" banner no longer comes back once the next game has started
- Counters on a card are drawn over its frame and border, not under them
- Play screen: changing a setting twice in a row (the draft format, the timer ...) no longer leaves the page empty
- Fixed a bug where floating mana of mixed colors was not spent automatically.
- Fixed a bug where autopay looped on filter lands, leaving mana floating and spells uncastable.
- Fixed a bug where casting your commander from the command zone failed.
- Fixed a bug where a spell could counter itself when it was the only target, without an arrow or a word.
- Fixed a bug where targets in a graveyard or exile (Cruel Revival) could not be picked.
- Fixed a bug where long choice lists overflowed the decision box.
- Fixed a bug where number fields ran over the settings in the decision box.
- Fixed a bug where damage assignment with several blockers or trample showed an empty prompt.
- Fixed a bug where target arrows came from the card clicked last instead of the spell or ability resolving (Atraxa's trigger).
- Fixed a bug where you could no longer create tables after leaving a single game early ("incompatible quit ratio").
- Fixed a bug where signing up failed on a server with Tailscale installed.
- Fixed a bug where draft packs were re-sent every 2 seconds and reset your selection.
- Fixed a bug where "no timer" in drafts still had a timer.
- Fixed a bug where Canadian Highlander lists with accented card names (Lorien Revealed) were unplayable.
- Fixed a bug where reminder text in brackets hid a keyword icon.
- Fixed a bug where an aura or equipment could drift onto the wrong creature, and where clicks hit a card under the one drawn on top.

### AI opponents
- Added AI opponents in every empty seat, playing random decks that are legal in the table's format (precons, winner lists, or a draft bot's deck at Limited tables).
- Added AI personalities: every AI seat is a named character (James, Mia, Theo ...) with a style (aggro, control, big, flyers, bombs, balanced) that shapes how it attacks, blocks and picks whom to attack.
- Added draft bot characters that pick by 17Lands card ratings, commit to colors softly, read signals and build two-color or splash decks in their style.
- Improved AI blocking: AIs block with creatures that would die only when an attack really hurts, and count every opponent's life in multiplayer.
- Improved AI attacking: AIs skip attacks that two or three blockers could kill together for free.
  > *Developer's note: The engine's AI only checked single blockers, so a 2/5 happily attacked into three creatures and died to a double block. This was the first of many AI fixes we want to make.*
- Fixed a bug where AIs looped untap abilities forever (Basalt Monolith).


