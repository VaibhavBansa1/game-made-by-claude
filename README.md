# A game made by Claude

![The same person three times: whole in a coat, cracked into plates, and coming apart into threads](docs/images/one-person-three-stages.jpg)

A person's mind is falling apart, and you walk around inside it. The further you go, the more the world breaks.

Vaibhav had the idea and directed the game by playing it and saying what felt wrong. Claude, an AI made by Anthropic, did the rest: the code, the pictures, the sound, the story and the testing. This repository holds everything that was made, including the versions that were rejected and the conversation that led to them. The work stopped on 24 December 2026, after two days. The last verdict was "somewhat playable but cringe".

## Open it in your browser

Nothing to download. Click a name to open it.

| Open | What it is |
| --- | --- |
| [**Words for your game**](https://claude.ai/artifact/8yoB8Q3UM4LCR2HDbagR56) | 83 words to ask for a better-looking game, with pictures |
| [**Seven Rings**](https://claude.ai/artifact/8qzyAEnzBUPzKXrkxSvy9X) | The last game: an open world with a story, enemies and bosses |
| [**The Folded Rooms**](https://claude.ai/artifact/CWpMFitKESdw33pmUth4pF) | The adventure where you fold the world and switch off gravity |
| [**Unmoored**](https://claude.ai/artifact/89ceKHBtFHCMtbhdhQ8xVZ) | The first game: an endless walk through a breaking mind |
| [**The story and rooms plan**](https://claude.ai/artifact/RgbiAjt63PHSPNt6ABoRJK) | The six-chapter plan for Seven Rings, later replaced by the open world |

On a phone, open the games in Chrome, because tilting doesn't work inside the Claude app. If a link doesn't open for you, everything is also in this repository.

## Start here: Words for your game

![The word guide: one stone room, with a button for every graphics word](docs/images/words-room.jpg)

It is hard to ask for a better-looking game when you don't know what the things you want are called. This website explains 83 words for graphics, camera, movement, puzzles, story, sound and bugs. The graphics words show the same room with and without the effect. Every word comes with a sentence you can copy and give to Claude.

- **Read them now:** [all 83 words on one page](words-for-your-game/WORDS.md)
- **Use it for your next game:** [how to ask for something that looks good](words-for-your-game/README.md)
- **See it move:** [open the website](https://claude.ai/artifact/8yoB8Q3UM4LCR2HDbagR56)

## The games

| Game | What it is | Where it stands |
| --- | --- | --- |
| [**Seven Rings**](games/3-seven-rings/) | An open world. The phone rang, you ran, and home broke into five pieces. Each piece lies in a place with its own style, with enemies, loot and three bosses. Hold jump and gravity lets go of everything. Lean the world and it slides. | **The last one.** It has a story and an ending, but the story is its weakest part. Only a test bot is known to have finished it. |
| [**The Folded Rooms**](games/2-the-folded-rooms/) | An adventure with enemies and loot. You fold the world flat, turn gravity onto a wall, or switch it off. Four places, three bosses. | Playable, with an ending. Tested part by part, not in one full run. |
| [**Unmoored**](games/1-unmoored/) | An endless walk through a breaking mind, with seven regions. You tilt the world to get through it. | Playable. Set aside because it became repetitive. |

The names above lead to the files. To play, use [the links at the top](#open-it-in-your-browser), or download this repository (green **Code** button, then **Download ZIP**), unzip it, and open a game's `index.html` in Chrome. You need to be online, because the games load Three.js from the internet.

![Seven Rings: light falling into the blue land, a boss in the violet land, the green land, and home with puddles that reflect the wrong place](games/3-seven-rings/screens/open-world/new-places.jpg)

![Seven Rings: he floats while gravity lets go of the whole world, in all six places](games/3-seven-rings/screens/open-world/gravity-break.jpg)

![The Folded Rooms: gravity switched off twice, the black place folded flat, and the white place like ink on paper](games/2-the-folded-rooms/screens/new-game.jpg)

## The idea

The world is the person's state of mind, so nothing in it is only decoration:

- **The world matters more than the person.** They are small, dim and faceless, because they can't find any meaning in themselves. The brightest light is always out in the world.
- **One person, three stages.** First a coat that still covers them, then cracked plates, then loose threads.
- **What you see becomes true.** Flatten the view and two far-apart ledges really do touch.
- **Gravity gives up when the person does.**
- **Every place is a way of not answering.** Walls, overgrowth, darkness, a blank page, a break. The game ends when they stop running and pick up the phone.

Read more in [the idea and the world](docs/idea-and-world.md), which also shows where Claude first got it wrong.

## The pictures

All of these were drawn by code, not by an image generator. They are [in full size here](concept-art/).

![Round one: the void, the character, plane shift, gravity break, tilt, panic, collapse](docs/images/art-round-1.jpg)
![Round two: three new characters, and an uneven world of merged blocks and hexagon columns](docs/images/art-round-2.jpg)
![Round three: a dimmer person in a much bigger world](docs/images/art-round-3.jpg)

## How it was made

Most versions here exist because Vaibhav played the one before it and said what was wrong with it.

- [**The making-of story**](docs/making-of.md): what was asked, what Claude understood, what went wrong and what changed
- [**The whole conversation**](docs/conversation.md): every prompt word for word, with Claude's replies
- [**The checklists**](docs/work-checklists.md): the steps of each round of work
- [**The plans**](plans/): the story, the 76 picks, the character designs and the open world

## What is in each folder

| Folder | Contents |
| --- | --- |
| [`words-for-your-game/`](words-for-your-game/) | The word guide website, its source, and a plain text version |
| [`games/`](games/) | Every saved version of the three games, with source code, tests and screenshots |
| [`concept-art/`](concept-art/) | 18 finished pictures from three rounds, the first seven drafts, and the code that drew them |
| [`plans/`](plans/) | Story, chapters, picks and designs |
| [`docs/`](docs/) | The idea, the making-of story and the full record |

## Credits

Idea and direction by Vaibhav. Everything else was made by Claude: shapes, textures, light, sound and music are all generated by the code, with no borrowed models, samples or images. The games use [Three.js](https://threejs.org) (MIT licence) and the Chakra Petch font. The word guide uses the Archivo font. Both fonts are under the SIL Open Font License, and all three load from the internet when you open a page.
