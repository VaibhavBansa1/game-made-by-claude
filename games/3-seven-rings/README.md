# Seven Rings

![Six places in one world: the walls in blue, the overgrown place in green, the dark, the blank page in white, the break in violet, and the broken house in the sky](screens/open-world/six-places.jpg)

His phone is ringing. It is the call he is afraid of, so he runs, and home breaks behind him. The five pieces fall in five places, and each place is a way he found not to answer. Bring the pieces back, then answer the phone.

**This is the newest game here, and it is still being worked on.** Open [`index.html`](index.html) to play.

| Place | How he avoided the call | What it gives back |
| --- | --- | --- |
| The walls (blue) | "You put up walls." | The front wall |
| The overgrown place (green) | "You let it all grow over." | The back wall |
| The dark (black) | "You turned off the lights." | The window wall |
| The blank page (white) | "You painted over everything." | The far wall |
| The break (violet) | "You broke it so it would stop." | The roof |

| Action | Keyboard and mouse |
| --- | --- |
| Run, look | W A S D, drag the mouse |
| Jump | Space, and again in the air |
| Burst of speed | Shift |
| Flatten the world | E |
| Make the wall you face the floor | Q |

On a phone, the controls are on screen.

## How he moves

[![Frames of him walking and running in each place, with his legs moving](screens/open-world/walking-frames.jpg)](screens/open-world/walking.mp4)

[Watch the 12-second clip](screens/open-world/walking.mp4). It was filmed in the current version, and Vaibhav hasn't judged this walk yet.

## Compared with the concept art

The art is on top, and real shots from the game are below.

![Four pieces of concept art above four shots from the game in the same places](screens/open-world/concept-vs-game.jpg)

It is much closer than any version before, but the art still has denser debris, softer light and a finer coat. These shots and the ones at the top are from v4, when his coat was longer.

## What is missing or not checked

- There are no enemies and no loot.
- Holding jump doesn't break gravity here. That is only in [The Folded Rooms](../2-the-folded-rooms/).
- Home has simpler stone than the chapter in v2 and v3.
- Only a test bot has finished it. Nobody has confirmed the difficulty, the sound, the frame rate or how it runs on a real phone.

## Versions

| File | What it is |
| --- | --- |
| [`v1-three-rooms.html`](versions/v1-three-rooms.html) | The first three rooms of a seven-room plan: a blue hallway, a black room you fold, and a green room where your last lap runs beside you |
| [`v2-stone.html`](versions/v2-stone.html) | Chapter one of a six-chapter plan, with stone walls and light worked out in advance. **Vaibhav rejected this one** |
| [`v3-legs-and-camera.html`](versions/v3-legs-and-camera.html) | The same chapter with a shorter coat, a closer camera and some glitches fixed. His legs were meant to be fixed too, but the real cause was only found in v5 |
| [`v4-open-world.html`](versions/v4-open-world.html) | One open world with every style in it. On most screens he floated with bent legs |
| [`v5-walking-fixed.html`](versions/v5-walking-fixed.html) | The same world, and now he walks and runs. The coat is shorter. Same as `index.html` |

Between v1 and v2 there was a plain grey version of chapter one. It wasn't kept as a file, but its pictures are in [`screens/greybox`](screens/greybox/).

## Why the stone version was rejected

![The word guide's stone room next to a real shot from the game](screens/website-vs-game.jpg)

On the left is the stone room from the word guide, and on the right is the game as it was in v2. It was a few small closed rooms, while the [concept art](../../concept-art/round3/) shows a huge broken world. The story didn't come across while playing. It was also only one chapter, and Claude should have said that more clearly.

## Source

- [`src-open-world/`](src-open-world/) belongs to v5. `base_fig.v4.js` is the figure as it was in v4.
- [`src/`](src/) belongs to v3.
