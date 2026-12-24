# The concept art

Every picture here is 1080 × 1920 and drawn by code Claude wrote in Python and C. No image generator was used. These are pictures of an idea, not screenshots from a game.

## Round 1: the key moments

![Round one](../docs/images/art-round-1.jpg)

From left to right: the void, the character, plane shift, gravity break, tilt, panic, collapse. Vaibhav approved the style, then rejected the character and the even boxes. The colours and lines stayed.

[Full size](round1-final/) · [First drafts](round1-drafts/)

## Round 2: nothing even

![Round two](../docs/images/art-round-2.jpg)

Three new characters (coat, broken plates, threads), then the world as merged blocks and as hexagon columns. Vaibhav liked all of them, but wanted far less glow.

[Full size](round2/)

## Round 3: the world matters more

![Round three](../docs/images/art-round-3.jpg)

The same three characters as one person coming apart, small and dim in a much bigger world. Vaibhav called these designs "fabulous". They are still what the game is measured against.

[Full size](round3/)

## The code

[`source/`](source/) holds the renderer. `r.c` is the fast part and has to be compiled to `r.so` first. The Python files then load it from a fixed path at the top of `eng.py`, `eng2.py` and `eng3.py`, so change that path to yours.
