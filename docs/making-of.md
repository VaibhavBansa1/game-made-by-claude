# How it was made

This is the short version of two days of work. Times are UTC, and the quotes are Vaibhav's. The full record is [the whole conversation](conversation.md).

| When | Vaibhav said | What came out of it |
| --- | --- | --- |
| 23 Dec, 12:59 | A game that breaks physics and reality | A first description, which missed the point |
| 23 Dec, 13:48 | "Show me the concept art first" | Seven pictures |
| 23 Dec, 13:55 | "I don't want even surfaces" | A rough, uneven world and three new characters |
| 23 Dec, 13:59 | | Unmoored, first playable version |
| 23 Dec, 14:53 | "I was not feeling anything" | Version 2: seven regions, tilt as a tool, a tutorial, sound |
| 23 Dec, 15:25 | "Very hard to play on phone and very easy to play on PC" | Version 3: new phone controls, islands to explore |
| 23 Dec, 18:33 | "Endless runners are very crowded genre" | The Folded Rooms, a new game with an ending |
| 23 Dec, 19:36 | "Whenever I jump, like it is falling apart" | Jump and climbing fixed, and a thread that shows the way |
| 24 Dec, 13:05 | A story, solvable steps, and "a website first" | Words for your game, and the first three rooms of Seven Rings |
| 24 Dec, 15:26 | 76 picks from the website | Chapter one in plain grey blocks |
| 24 Dec, 15:44 | "It does not look like the concept arts" | New movement, and stone rooms with real-looking light |
| 24 Dec, 16:46 | Rejected | Work stopped |
| 24 Dec, 17:17 | "Keep all the styles", and "go for it" | One open world with every style in it |
| 24 Dec, 18:07 | "He is just floating in air" | The real cause of his broken walk, found and fixed |
| 24 Dec, 18:19 | "Now I like the game", but the gravity break was gone | Every request on one list, and four new versions that worked through it |
| 24 Dec, 19:41 | "Somewhat playable but cringe" | Work stopped here |

## Unmoored: a world that was only pretty

The first pictures were approved, but not for long. Once Vaibhav saw them at full size, the character looked wrong and the boxes looked too even. Round two brought merged blocks, hexagon columns and three characters. Round three turned the character's glow down and made the world tower over them. Vaibhav later called those pictures "fabulous".

The first playable game did not live up to them. In the first playtest Vaibhav felt nothing, got stuck at a long jump and died, and the help text disappeared. Some of this was plainly Claude's fault: the jump only worked from the last few metres before the edge, while the text said to jump much earlier.

Version 2 added seven regions with their own physics, look and music. Version 3 rebuilt the phone controls and added places to explore. It still wasn't enough:

> I am playing that game endlessly, hoping for something will happen, but I know there is nothing that will happen because everything is procedurally generated.

**Learned:** more variety doesn't fix a game where nothing happens.

## The Folded Rooms: every trick gets a purpose

This was a new game with places made by hand, enemies, loot, three bosses and an ending. Folding the view now opens paths. Turning gravity makes a wall into a floor. Holding Space takes gravity away from everything at once, which Vaibhav had missed from the first version and asked for in Hindi.

It had a bad flaw. Pressing Space twice to climb also switched gravity off, so normal play kept tearing the world apart by accident. The test bots had not caught it.

**Learned:** a bot can show that a game can be finished. It can't show that a person will understand it.

## Seven Rings: a plan is not a game

Vaibhav asked for the runner again, with a story, rooms to solve and better graphics, and for a website of words to ask with. They picked 76 of its 83 words. One of the picks asked to play the rooms as plain grey blocks before any art went in, so Claude built chapter one that way.

The grey version came as a disappointment, because it looked nothing like the website. Claude then gave the whole chapter stone walls and light worked out in advance. The result was closer to the website's stone room, but further from the pictures Vaibhav loved. It was a few small closed rooms, and the art was a huge broken world. Vaibhav's reaction was angry, and fair:

> What the fuck is this game? Huh? What is the story? And like only 4 levels?

Claude put the game next to the art, agreed it wasn't close, and stopped. It had also never said clearly enough that this was one chapter out of six.

The next message explained what was worth keeping: all the styles, joined by one story. It also pointed out that the character crouched while running and his legs never moved. That was true. Claude had checked his movement only in still pictures, where the long coat hid the problem.

**Learned:** compare a real shot of the game with the art before showing it. Check movement while it moves. Say plainly what is not finished.

## The open world: every style gets a reason

About half an hour after the go-ahead, the closed rooms were gone. Home now stands in the middle of one continuous land, with five places around it in the blue, green, black, white and violet styles. The broken house hangs in the sky, so you can see what is still missing. The 2D/3D switch is back and has a use, and the ground cracks as you walk.

This time the game was put [next to the concept art](../games/3-seven-rings/screens/open-world/concept-vs-game-v4.jpg) before Vaibhav saw it, together with a list of what still falls short: less debris, harsher light, a plainer coat, and no enemies yet.

The first thing Vaibhav said about it was not about the world:

> Character is not moving correctly. He is just floating in air with his Crotched legs.

Claude had already said twice that the legs were fixed. Both times the tests agreed, and both times they were missing the same thing. The game only found the floor reliably on a screen running at exactly 60 frames a second, and the tests only ever ran at that speed. On other screens he fell and landed many times a second, so he stayed stuck in the bent-leg landing pose.

This time Claude first made the fault happen with real key presses, then fixed the floor check and tested slow, uneven and very fast screens. There is also [a clip of him walking](../games/3-seven-rings/screens/open-world/walking.mp4), so Vaibhav can judge it by eye.

**Learned:** when a person sees a fault and the tests don't, the tests are wrong. Make the fault happen first, then fix it.

## "Now I like the game", and what got lost

Vaibhav's next message was the best so far, with a fair complaint in it:

> Now I like the game, but you kinda broke the gravity breaking feature. [...] You lost most of the things that I have told you to put on.

Each new game had started fresh, and each time some of the older requests were left behind. The gravity break, the enemies and the loot were all in The Folded Rooms, but not in the open world.

So Claude went through every message again and made [one list of everything Vaibhav asked for](../plans/everything-asked-for.md), with what is in, partly in or missing. The gravity break came back first, in every place. Enemies, loot, upgrades and three bosses followed. Then came leaning and shaking the world, walking with the phone, panic that can switch to first person, a tutorial, sound for each land, and [a denser world with softer light](../games/3-seven-rings/screens/open-world/new-places.jpg).

The last round filled [the empty home](../games/3-seven-rings/screens/open-world/who-lived-here.jpg) with things that show who lived there, added a bridge that breaks under his feet, and made the game lighter to draw.

Every line on the list is now either in, or left out with a reason. "In" means that it is built and a bot has played through it. Whether it feels right, sounds right and runs well on a real phone is still for Vaibhav to say.

**Learned:** starting over loses things quietly. Keep one list of every request, and check it before calling a version finished.

## "Somewhat playable but cringe"

Then Vaibhav gave the last verdict:

> Okay, this is somewhat playable but cringe. But I okay, we should call it off here, I guess.

In the same message they asked for games with this kind of world "with a better story obviously". Claude agreed that the story was the weakest part, and named [six games that do it better](conversation.md#16-somewhat-playable-but-cringe), starting with Hellblade: Senua's Sacrifice and Control.

It is a fair ending to the record. By then nearly everything on the list was in the game: every style, every trick, enemies, loot and bosses. None of it made the story good. Claude had written that story alone, and kept adding features around it before anyone had said that it worked.

**Learned:** a full list of features is not a good game. Get the story to work first, in its simplest form, and only then build on it.

## What Claude can't check alone

Every version Vaibhav played had first been tested by automatic players and checked in screenshots. Nobody at this end could feel whether a jump is fun, hear the sound, or measure the speed on a real phone. All of that came from Vaibhav playing, so the most useful lines in this repository are the prompts.

## Where it stands

The work stopped here, at version 9 of Seven Rings. Everything is saved in this repository, so it can be picked up again. The first thing to fix would be the story.
