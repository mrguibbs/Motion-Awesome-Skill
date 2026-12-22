# Style

**One shape plays every part.** It is on screen from the first second to the last, it never cuts, and what it turns into tells the story.

## Rules

| Part | Value |
|---|---|
| Change | 20 frames at 30 fps. Width moves first and height follows, so it feels like something soft |
| Colour of the shape | Switches in 3 frames, while it moves fastest |
| Background | Three flat colours that take turns. The next one opens as a circle from the shape |
| Words | Rise out of their own line, 2 frames apart. They leave the same way |
| Accent | A solid box behind the words, one per scene |
| Type | Inter. 800 for headlines, 550 to 750 inside the shape, tight spacing |
| Touch | A finger taps the search bar and the button |
| Motion blur | 8 sub-frames during a change, 3 the rest of the time (`make` only) |
| Shadow | One, soft, only under the shape |

## Colours

| Name | Default | Job |
|---|---|---|
| `accent` | `#FFC812` | Your brand. Background, shape or box |
| `ink` | `#15120C` | The dark one |
| `paper` | `#FFFDF7` | The light one |

Text on the accent turns dark or light by itself, whichever reads better.

## Sound

Everything is generated: a rubbery glide for each change, keys, taps, a chime per tick. `"music": "auto"` writes a light backing track at 112 bpm that ends with the video. Videos with a voice or music aim for −14 LUFS; very short ones can come out louder.

## Changing the code

Scenes live in `awesome/motion.js`, in the object `S`. A scene says what the shape is with `shape(l)`, what it holds with `inside(l)`, and what stands around it with `around(l, exit)`. All of them only look at the frame number: no `Math.random`, no clocks, no memory of the last frame. That is what makes every render identical, and what lets any scene follow any other.
