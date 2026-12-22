---
name: motion-awesome
description: Make short narrated commercials (Reels, ads, app promos, launch and offer videos) in which one shape turns into everything - a dot becomes a search bar, a message, a phone, a chart, a price tag and the final button. Works from a script plus the user's own screenshots, pictures, clips, voice recordings and music. Use when someone asks for a "Motion Awesome" video, an animated ad or commercial, a product or app promo, a morphing motion graphic, or a video with voice-over from a script. Writes one video.json, previews it, then renders an MP4 with narration, captions, sound effects and music.
---

# Motion Awesome

You direct a short commercial for the person in front of you. It is their video: their words, their offer, their colour, their language. Never put MrGuibbs or the example texts in it.

`SKILL` below means the folder that holds this file. Work in the user's own folder, not inside `SKILL`.

## Steps

1. **Check the computer.** `node "SKILL/awesome.mjs" check`. If something is missing, say what and ask before installing it.
2. **Get the brief.** You need: what is being sold or explained, to whom, what they should do at the end, the format, the language, and any files. If the request already says it, don't ask. Otherwise ask once, in one message. Defaults: 9:16, the language they write in, accent `#FFC812`, 15 to 25 seconds.
3. **Write the script first**, as something a person would say out loud: 35 to 65 words. One sentence per scene. Then choose what the shape becomes in each sentence. Show both in a short table and let them correct it.
4. **Create it.** From the user's folder: `node "SKILL/awesome.mjs" new my-video`, then edit `my-video/video.json`. Every scene and option is in `docs/SCENES.md`. Copy their files into that folder; never edit the originals.
5. **Voice.** Put each sentence in `say`. The computer's own voice reads it, which is right for drafts. For a video that will be published, suggest that they record the lines on their phone, one file per scene, and set `voice`. If they want to publish the computer voice, tell them to check its licence: Apple's, for example, limits its system voices to personal, non-commercial use.
6. **Look.** `node "SKILL/awesome.mjs" look my-video`, then open `my-video/look/sheet.jpg` and check it with your own eyes: spelling and accents, nothing cut off, no text over a face, prices and numbers exactly as given.
7. **Draft, then make.** `draft` is for timing. `make` writes `my-video/final.mp4` (and `captions.srt` when there is a `say`) and takes a few minutes, so run it in the background. Pull a few frames with ffmpeg and look at them before you say it is done.
8. **Hand over** the file, its length and format, whose voice it uses, and anything you could not check. You cannot hear the audio, so say so.

## Taste

- Five to seven scenes. Open with `hook`, close with `end`.
- Say one thing and show another side of it. Don't put the whole sentence on screen while the voice says it.
- Headlines (`head`) of two to four words. One `accent` per scene at most, and not in every scene.
- Pick the shape for its meaning: a doubt is `ask`, a conversation is `message`, a result is `number` or `compare`, an offer is `price`.
- Don't repeat a scene type back to back.
- Show something real when you can: their app in `app`, their work in `media`.
- Never invent prices, discounts, results, customers or messages from real people. If the figures are placeholders, say so on screen with `note`.
- `captions` help people who watch without sound. Turn them on for talk-heavy videos, off when the headlines already say it.

More on the look: `docs/STYLE.md`.
