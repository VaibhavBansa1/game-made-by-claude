# Words for your game

![Cards from the word guide, each with a picture you can slide between without and with](../docs/images/words-cards.jpg)

[**Open the website**](https://claude.ai/artifact/8yoB8Q3UM4LCR2HDbagR56), or read [all 83 words on one page](WORDS.md).

Claude made this after Vaibhav asked for "a website first that lists the terminology for what I want to ask". Each word has a picture or a small moving drawing, a plain meaning, and a sentence you can copy. You can search in your own words, such as "shiny floor" or "stuck".

The stone room at the top is one still picture made for this page. It is not a screenshot from a game.

## How to use it for a new game

1. **Say what the player should feel, in one sentence.** For this game it was "a falling apart world representing a person's mental state". Almost every good decision later came from that sentence.
2. **Ask for pictures before code.** Say yes or no to the look while it is still cheap to change.
3. **Pick a few words, not all of them.** Vaibhav picked 76 at once, which is a direction for a whole game. Five or six words make one good update you can judge.
4. **Change the sentences.** They are written for this game. Swap in your own places, people and colours.
5. **Ask for one small part that is completely finished.** Look for "Vertical slice" in the guide. It shows early whether the real game can match the pictures.
6. **Ask for a real shot from the game next to the picture.** In this project that comparison came too late, and the game had drifted far from its own art by then.
7. **Make the story work before you add features.** Tell it in a few plain sentences first, and see if you care. This game ended with nearly every feature on the list, and Vaibhav still asked for one "with a better story obviously".
8. **Play it, then say what you felt.** "I was not feeling anything" changed this game more than any technical note did.

## Words that make the biggest visual difference

If you only want a game to look better, start with these:

| Word | Why |
| --- | --- |
| Global illumination, baked | Light that bounces does more for realism than detail does |
| Ambient occlusion | Things look like they touch the floor instead of floating |
| PBR materials and roughness | Stone looks like stone, and a wet floor looks wet |
| Volumetric light and fog | Gives the air depth, so big places feel big |
| Colour grading | Each place gets a mood of its own |
| Weathering | Makes a place look old and lived in |

## Files

| File | What it does |
| --- | --- |
| `terms.js` | All the words. Edit this one to make your own guide |
| `moves.js` | The small moving drawings |
| `room.js`, `layers.js` | The stone room, stored as separate layers of light so each one can be switched off |
| `sounds.js` | The sound examples |
| `page.js`, `index.html` | The page itself |
| `source/` | The renderer that drew the stone room, and the tests |
