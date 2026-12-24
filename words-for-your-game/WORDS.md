# All the words, in one page

The same words as [the website](index.html), as plain text you can read and copy here. Find the thing you want, copy the sentence, change the details to fit your game, and paste it to Claude.

"Phone" is an estimate of how heavy the effect is for a phone to draw. It was not measured.

## Good places to start

- **Turn the runner into solvable steps:** Level-based structure, Onboarding, Teach, test, twist, State puzzle, Checkpoint, Vertical slice
- **Make it look real, and still run on a phone:** Baked lighting, Ambient occlusion, PBR materials, Weathering, Volumetric light, Frame rate
- **Give it a story:** Three-act structure, Inciting incident, Environmental storytelling, Motif, Gameplay and story in harmony, Pacing
- **Make moving feel good:** Coyote time, Input buffering, Mantling, Squash and stretch, Hit stop, Game feel

## Contents

- [Light](#light) (8)
- [Surfaces](#surfaces) (8)
- [Camera](#camera) (12)
- [World](#world) (9)
- [Movement](#movement) (10)
- [Levels and puzzles](#levels-and-puzzles) (12)
- [Story](#story) (9)
- [Sound](#sound) (4)
- [Making and fixing](#making-and-fixing) (11)

## Light

Light does more for realism than detail does. If a room looks fake, start here.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Global illumination** | Light hits one surface, bounces, and softly lights the next one. Dark corners get a little colour from the walls around them. | Add global illumination so light bounces between the walls and fills the dark corners. Bake it, so it still runs on my phone. | Heavy live, light if baked |
| **Ambient occlusion** | Soft darkness where two surfaces meet. Without it, objects look like they float instead of touching the floor. | Add ambient occlusion so the blocks look like they really touch each other and the floor. | Medium |
| **Soft shadows** | The edge of a shadow gets blurrier the further it falls from the thing that casts it. Hard edges look like an old game. | Make the shadows soft, sharper near the feet and blurrier further away. | Medium |
| **Volumetric light** | You can see the beam itself, because the air holds dust. Also called god rays. | Add volumetric light coming down through the broken ceiling, so I can see the beams in the air. | Heavy |
| **Key light and fill light** | The key light is the strong main one. The fill light softens the dark side. Less fill feels tense, more fill feels safe. | Use one strong key light and very little fill light in this room, so it feels tense. | Light |
| **Rim light** | A thin line of light around the edge of a person, so they stand out from a dark room. | Put a faint rim light on the character so I never lose them in the dark, but keep the body dim. | Light |
| **Bloom** | Very bright things spill a soft glow around them, the way they do through a real camera lens. | Keep bloom only on the doors and the lights. Take it off the character. | Medium |
| **Emissive surfaces** | A surface that shines by itself, like a screen or a neon sign. | Make the exit door emissive and let it be the only thing in the room that glows, so I know where to go. | Light |

## Surfaces

What things are made of. These words turn a plain shape into stone, metal, water or cloth.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **PBR materials** | Physically based rendering. Each surface is told what it really is, such as stone or metal, and reacts to light the way that stuff does. | Use PBR materials: rough concrete for the blocks, dark metal for the frames, heavy cloth for the coat. | Light |
| **Roughness** | How sharp or smeared a reflection is. Low roughness is polished or wet. High roughness is dry and dull. | Lower the roughness of the floor so it looks polished, and keep the walls rough. | Light |
| **Normal map** | A picture that fakes small bumps and cracks with light, without adding any real shape. Cheap detail. | Add normal maps so the walls show pits and cracks when light moves across them. | Light |
| **Procedural texture** | A surface pattern made by code instead of a photo. It never repeats and adds nothing to download. | Give the blocks a procedural concrete texture, so no two blocks look the same. | Medium |
| **Weathering** | Stains, chips, cracks and dirt that say a place is old and somebody used it. | Add weathering: water stains running down the walls, chipped edges and cracks. More of it the deeper I go. | Light |
| **Reflections** | The floor shows the room upside down. Puddles do it clearly, stone only a little. | Add puddles with reflections, and let the reflection show something that is not really in the room. | Heavy |
| **Bevelled edges** | Real corners are never perfectly sharp. A tiny rounded edge catches light and makes a block look solid. | Bevel the edges of every block so they catch the light. | Light |
| **Stylised rendering** | A look that is drawn on purpose instead of copying a photo. Your games do this now, with lines and dots. You can mix the two. | Keep the line style, but put real light and shadow underneath it, so it is stylised and still believable. | Light |

## Camera

How the picture is taken. The same room can feel huge, sick, calm or fast.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Depth of field** | One distance is sharp and the rest is blurred. It tells the eye where to look. | Use depth of field in story moments only. Keep everything sharp while I am playing. | Heavy |
| **Atmospheric fog** | Far things fade into the air. It makes a place feel large and hides where it ends. | Add atmospheric fog so the far blocks fade away and the place feels endless. | Light |
| **Colour grading** | The last colour change over the whole picture. It sets the mood of a scene. | Grade each chapter differently: cold blue at the start, sick green in the middle, almost no colour at the end. | Light |
| **Tone mapping** | How very bright light is squeezed to fit the screen. Bad tone mapping burns bright areas to flat white. | Use filmic tone mapping so bright doors keep their detail and do not burn to white. | Light |
| **Vignette** | The edges of the screen get darker. It pulls your eye to the middle and can feel like tunnel vision. | Close the vignette in slowly as the character panics. | Light |
| **Film grain** | Fine moving noise over the picture. It hides clean computer edges and feels like film. | Add light film grain. Make it stronger when the mind is breaking. | Light |
| **Chromatic aberration** | Red and blue slide apart at the edges, like a cheap lens. Good for a hit or a glitch, tiring if it stays on. | Flash chromatic aberration for a moment when I get hurt, then remove it. | Light |
| **Motion blur** | Fast things smear in the direction they move. It sells speed. | Add a little motion blur at the sides of the screen when I dash. | Medium |
| **Field of view** | How wide the camera sees. Widening it for a moment makes running feel faster. | Widen the field of view when I sprint and narrow it when I am scared. | Light |
| **Orthographic camera** | A camera with no distance. Far things stay the same size, so two far apart ledges can look like they touch. This is what your Fold does. | When I fold the world, blend smoothly from perspective to an orthographic camera so I can see the ledges line up. | Light |
| **Camera damping** | The camera follows a little late and settles gently, instead of being glued to the player. | Add camera damping so it follows smoothly and never snaps on sharp turns. | Light |
| **Establishing shot** | A wide view of a new place before you play in it. It shows how big it is and where you are going. | Start every chapter with a three second establishing shot that shows the exit. | Light |

## World

How the place is built, and how it breaks.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Handcrafted level** | A person decides where each thing goes, for a reason. Procedural means code scatters it. Your runner felt the same everywhere because it was procedural. | Make the rooms handcrafted. Use procedural generation only for the debris and the background. |  |
| **Modular kit** | A small set of pieces that fit together in many ways. It is how big places get built quickly. | Build a modular kit of ten concrete pieces and make every room from them. | Light |
| **Fractal detail** | Big shapes made of smaller copies, made of smaller ones again. It is the uneven merged block look you asked for. | Give the walls fractal detail: big blocks that split into smaller ones near the places that matter. | Medium |
| **Destruction physics** | Things break into pieces that fall, bounce and pile up. Usually they are cut into pieces before the game starts. | Pre-fracture the bridge so it breaks into chunks under my feet, with destruction physics on the pieces. | Medium |
| **Set dressing** | The small objects that make a room feel lived in: a chair, a cup, papers. | Add set dressing to the home room: a chair pulled out, a cold cup, a coat on the floor. | Light |
| **Landmark** | One big thing you can see from everywhere. You always know where you are, without an arrow on screen. | Put one landmark on the horizon that I can see from every room and finally reach at the end. | Light |
| **Cloth simulation** | Cloth that swings, folds and lags behind the body as it moves. | Add simple cloth simulation to the coat, so it swings when I turn and floats when gravity goes. | Medium |
| **Particle system** | Hundreds of tiny dots moved together. Used for dust, sparks, ash and smoke. | Use a particle system for dust that hangs in the air and gets pulled toward me when gravity breaks. | Medium |
| **Inverse kinematics** | The legs bend so the feet rest on uneven ground, instead of floating or sinking in. | Use inverse kinematics on the feet so they rest properly on uneven blocks. | Medium |

## Movement

Why a jump feels good or bad. You said climbing was hard and jumps broke gravity by accident. These are the words for fixing that.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Coyote time** | You can still jump for a moment after running off an edge. It forgives you for being a little late. | Add 0.1 seconds of coyote time so I can still jump just after leaving a ledge. | Light |
| **Input buffering** | If you press jump just before landing, the game remembers it and jumps when you land. | Buffer the jump button for 0.15 seconds, so pressing it a little early still works. | Light |
| **Variable jump height** | A tap makes a small jump and a longer press makes a high one. | Add variable jump height, but make sure a long press never sets off the gravity break by accident. | Light |
| **Air control** | How much you can steer while you are off the ground. | Give me more air control on phone than on PC, because the stick is less exact. | Light |
| **Mantling** | The character grabs a ledge and pulls themselves up on their own if the jump was nearly high enough. | Add mantling, so if my hands reach the ledge I climb up without pressing anything. | Light |
| **Squash and stretch** | The body stretches when it jumps and squashes when it lands. Even a tiny amount makes it feel alive. | Add a small squash when I land, and more of it after a long fall, so I feel heavy. | Light |
| **Anticipation** | A small move the other way before the big one, like bending the knees before a jump. | Add a very short anticipation before heavy strikes. Do not delay the jump. | Light |
| **Hit stop** | The game freezes for a tiny moment when a hit lands. It makes the hit feel strong. | Add 60 milliseconds of hit stop when my strike lands. | Light |
| **Screen shake** | The camera jolts for a moment when something heavy lands. Always give a way to turn it off. | Add short screen shake when gravity slams back, with a setting to turn it off. | Light |
| **Game feel** | All the small reactions added together: sound, dust, shake, squash. Makers also call it juice. When you said you felt nothing while playing, this was missing. | The game feel is flat. Every jump, landing and hit should answer with movement, dust and sound. | Light |

## Levels and puzzles

How to turn an endless run into steps a person can solve.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Level-based structure** | The game is cut into chapters with a start and an end, instead of running until you die. | Turn the runner into a level-based game with six chapters. Each one ends when I solve its last room. |  |
| **Onboarding** | The first minutes teach you how to play by letting you do it safely, not by showing text. | Build onboarding into the first room. Teach one move at a time, in a place where I cannot die. |  |
| **Teach, test, twist** | Each idea gets three rooms. The first shows it safely, the second asks you to use it, the third breaks what you expected. | Design every puzzle idea as teach, test, twist, across three rooms. |  |
| **Critical path** | The shortest way through the game. Side paths hold extras and are never needed to finish. | Keep the critical path clear and short, and put one optional secret off it in every chapter. |  |
| **Signposting** | Light, colour and shape quietly point to the next step. | Use signposting with light: the way forward is always the brightest thing on screen. | Light |
| **Affordance** | A thing looks like what you can do with it. A ledge you can climb looks different from one you cannot. | Give clear affordances: every edge I can climb has the same worn white line. | Light |
| **Lock and key** | Something blocks the way until you find or learn what opens it. The key can be a new skill. | Use lock and key design where the key is an ability, so I return to an old room and can finally cross it. |  |
| **State puzzle** | The room can be in several states, and you find the order of changes that opens the way. | Make a state puzzle where turning gravity moves the blocks, and only one order builds the bridge. |  |
| **Perspective puzzle** | The answer is a point of view. When you look from the right angle, broken parts join into a path. | Make a perspective puzzle where the bridge is only whole when I see it from one exact angle. | Light |
| **Difficulty curve** | How the challenge rises and rests over time. A good one goes up in waves, not in a straight line. | Smooth the difficulty curve, and give phone and PC their own settings. |  |
| **Checkpoint** | The place you come back to after you fail. Close ones let you try hard things without fear. | Put a checkpoint before every puzzle, so I never replay a part I already solved. |  |
| **Set piece** | A big moment made for one place and never repeated. | Give each chapter one set piece, like the whole room folding shut while I run through it. | Medium |

## Story

Ways to tell a story while the player is still playing.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Three-act structure** | A start that shows what is wrong, a middle that makes it worse, and an end that settles it. | Plan the story in three acts: the coat, the broken plates, and the threads. |  |
| **Inciting incident** | The event that starts everything. Before it life is normal, after it you cannot go back. | Give the game an inciting incident in the first two minutes, so I know why I am running. |  |
| **Environmental storytelling** | The place tells the story. A warm cup and a fallen chair say more than a paragraph. | Use environmental storytelling. Let me work out who lived here from what they left behind. |  |
| **Foreshadowing** | You are shown something small early, and later you understand what it meant. | Foreshadow the final boss by showing my own figure standing far away in every chapter. |  |
| **Motif** | One image or sound that keeps coming back and means more each time. | Make the red thread the motif. Every chapter uses it in a new way. |  |
| **Pacing** | The rhythm of loud and quiet parts. Without quiet, loud stops working. | Fix the pacing: after each hard room, give me a quiet one with nothing to fight. |  |
| **Diegetic interface** | Information that lives inside the world. The coat tears instead of a health bar going down. | Make the health diegetic: show it as threads coming loose from the coat. | Light |
| **Gameplay and story in harmony** | What you do and what the story says are the same thing. If the story is about losing control, the controls should slip. | Every mechanic should mean something. Gravity should fail only when the person gives up. |  |
| **Unreliable narrator** | The voice or the world telling you the story is wrong, and you slowly notice. | Use an unreliable narrator: the captions say the room is empty when it is not. |  |

## Sound

Press the buttons to hear each one. Headphones help.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Reverb** | Sound bouncing around a room. It tells your ears how big the place is. | Add reverb that matches the room: long in the great halls, almost none in the small rooms. | Light |
| **Spatial audio** | A sound comes from a place. You can hear where an enemy is without seeing it. | Use spatial audio for enemies, so I can hear which side they are on. | Light |
| **Adaptive music** | The music adds and removes layers depending on what is happening. | Make the music adaptive: one low note while I explore, then drums join when something sees me. | Light |
| **Foley** | The small sounds of a body: steps, cloth, breath. Each floor should sound different. | Add foley for footsteps and the coat, with a different step on stone, metal and water. | Light |

## Making and fixing

Words for asking about bugs, slowness, and how the work is done.

| Word | What it means | What to say | Phone |
| --- | --- | --- | --- |
| **Frame rate** | How many pictures are drawn each second. 60 is smooth, below 30 feels heavy. | Keep the frame rate at 60 on my phone. If it drops, lower the effects by itself. |  |
| **Baked lighting** | The light is worked out once, before the game runs, and saved into the walls. It looks real and costs almost nothing, but it cannot move. | Bake the lighting for everything that never moves, and keep one live light for the character. | Light |
| **Level of detail** | Far things are swapped for simpler ones that you cannot tell apart. | Add level of detail so far blocks use simple shapes and my phone does less work. | Light |
| **Instancing** | Thousands of copies of one shape are drawn in a single order to the graphics chip, instead of one by one. | Use instancing for all the blocks and debris to cut the draw calls. | Light |
| **Anti-aliasing** | Smooths the jagged steps on slanted lines. | Turn on anti-aliasing. The thin lines are jagged on my PC. | Medium |
| **Hitbox** | The invisible shape the game uses to decide if two things touch. Fair games make it a bit smaller than you. | Make my hitbox smaller than the character, so near misses count as misses. |  |
| **Clipping** | Things pass through each other when they should not, like an arm going into a wall. | Fix the clipping: the camera goes inside the wall when I stand close to it. |  |
| **Softlock** | The game still runs but you can no longer win, for example when the key falls out of the world. | Check every room for softlocks. If I can get stuck, move me back to the checkpoint. |  |
| **Steps to reproduce** | The exact actions that make a bug happen. It is the quickest way to get one fixed. | Bug: in the Green room, I turn gravity twice and then jump. I expect to land, but I fall through the floor. It happens every time, on PC. |  |
| **Greybox** | A level built from plain grey blocks to test if it is fun, before any art is made. | Greybox the first three puzzle rooms and let me play them before you add any art. |  |
| **Vertical slice** | One short part of the game, finished to final quality, to prove the idea before building the rest. | Build a vertical slice first: one chapter with final graphics, sound, story and three puzzles. |  |
