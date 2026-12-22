# Scenes

A video is a `video.json` file: a format, your colours and a list of scenes. The same shape goes through all of them.

```json
{
  "format": "9:16",
  "lang": "en-US",
  "theme": { "accent": "#FFC812" },
  "music": "auto",
  "scenes": [
    { "type": "hook", "text": "Lunch is late again", "accent": "again", "say": "Lunch is late. Again." },
    { "type": "end", "button": "Order now", "name": "@yourname", "say": "Order now." }
  ]
}
```

## Settings for the whole video

| Name | What it does | If you leave it out |
|---|---|---|
| `format` | `9:16`, `16:9`, `1:1`, `4:5`, or a size such as `1600x500` | `9:16` |
| `theme.accent` | Your main colour | `#FFC812` |
| `theme.ink`, `theme.paper` | Your dark and light colours | near black, warm white |
| `lang` | Language of the voice, such as `pt-BR` | `en` |
| `locale` | How numbers are written (`pt-BR` writes 1.299,90) | `en-US` |
| `music` | `"auto"` for a generated track, or an audio file in the same folder. Use music you have the rights to | no music |
| `captions` | `true` shows the spoken words in short groups | `false` |
| `narrator` | Name of a computer voice, or `false` for none. See them with `node awesome.mjs voices pt-BR` | the best one found |
| `speed` | Speed of the computer voice, around 1 | `1` |
| `effects` | Volume of the sound effects, 0 to 1 | `1` |

## The ten scenes

| Type | What the shape becomes | Needs | Can have |
|---|---|---|---|
| `hook` | The full stop of your first line | `text` | `accent` |
| `ask` | A search bar where a question is typed | `text` | |
| `message` | A chat bubble, with an answer | `text` | `from`, `reply` |
| `app` | A phone or window with your screenshot | `file` | `device` (`phone` or `window`) |
| `number` | A disc with a number that counts up | `value` | `prefix`, `suffix`, `label` |
| `compare` | The second of two bars | `a`, `b` (each with `label` and `value`) | `prefix`, `suffix`, `note` |
| `checklist` | A card that ticks itself | `items` (up to 6) | |
| `price` | A price tag | `now` | `was`, `prefix` (`$` if you leave it out), `suffix`, `note` |
| `media` | A frame for your picture or clip | `file` | see below |
| `end` | The button, pressed | `button` | `name`, `line` |

Every scene can also have:

| Name | What it does |
|---|---|
| `head` | A headline next to the shape (not in `hook`, which is all headline) |
| `accent` | The words of the headline that get a coloured box |
| `say` | The sentence spoken in this scene |
| `voice` | Your recording of that sentence, such as `line-1.m4a` |
| `seconds` | Length. Without it, a scene lasts as long as its sentence, or as long as it takes to read |
| `ground` | Background: `accent`, `ink` or `paper`. Without it, they take turns |

In `text` and `head`, a `|` starts a new line. The bars in `compare` start at zero and are drawn to scale.

## Your files

Put everything in the same folder as `video.json`.

| File | Tips |
|---|---|
| Screenshot (`app`) | Tall ones go on a phone, wide ones in a window. If it is taller than the screen, it scrolls |
| Picture (`media`) | JPG, PNG or WebP, shown whole |
| Clip (`media`) | Any video FFmpeg can read. `start` and `seconds` choose the part, `sound: true` keeps its audio |
| `full: true` | The picture or clip fills the frame. `focus` picks what a clip keeps when cropped: 0 left, 0.5 middle, 1 right |

## The voice

- **Your own recording** is the best one. Record each sentence as its own file and name it in `voice`. Silence at both ends is removed and the volume is evened out. Keep the sentence in `say` too if you want captions.
- **The computer's voice** reads `say` when there is no recording. It needs no account and no internet. Check its licence before you publish it: Apple's system voices, for example, are for personal, non-commercial use.
- `make` also writes `captions.srt`, one line per scene, ready to upload.
- The words in on-screen `captions` are spread over the sentence by length. They follow the voice closely, not to the exact frame.
