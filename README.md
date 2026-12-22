<p align="center"><img src="docs/media/banner.webp" width="100%" alt="The full stop of the words Motion Awesome turns into a search bar, a phone, a price tag and a button"></p>

# Motion Awesome

Turn your script, screenshots and clips into narrated commercials where one shape becomes everything on screen, made by [Claude Code](https://claude.com/claude-code) and rendered on your computer with [Node.js](https://nodejs.org), [FFmpeg](https://ffmpeg.org) and [Google Chrome](https://www.google.com/chrome/).

**English** · [Português](README.pt-BR.md)

<table>
  <tr>
    <td align="center"><img src="docs/media/starter.webp" width="230" alt="Vertical example in yellow, in English"></td>
    <td align="center"><img src="docs/media/pt-br.webp" width="230" alt="Vertical example in Portuguese with captions, in green"></td>
    <td align="center"><img src="docs/media/your-files.webp" width="420" alt="Widescreen example with a phone, a picture and a clip, in coral"></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/starter/video.json">Vertical, in English</a></td>
    <td align="center"><a href="examples/pt-br/video.json">Portuguese, with captions</a></td>
    <td align="center"><a href="examples/your-files/video.json">Your own files, widescreen</a></td>
  </tr>
</table>

Every video above was made with this repo. The files are in [`examples/`](examples).

## ✨ What you get

- **One shape, the whole film.** It opens as the full stop of your headline, then becomes a search bar, a message, a phone, a chart, a price tag and the button at the end. It never cuts.
- **A voice.** Record your lines on your phone, or let your computer read them for a draft. Each scene lasts as long as its sentence.
- **Ten scenes** to mix, with your colours, words, screenshots, photos, clips and language.
- **Sound and captions:** effects and a backing track are generated for your video, along with a `captions.srt` file. You can use your own music instead.
- **No paid service needed.** Everything here renders on your computer. Claude Code itself needs its own account.

## 🚀 Quick Start

### 1. Install what it needs

You need Node.js 22 or newer, FFmpeg, Google Chrome, [Git](https://git-scm.com) and Claude Code.

**Mac**, with [Homebrew](https://brew.sh):

```bash
brew install node ffmpeg git
```

**Windows**, in PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS Gyan.FFmpeg Git.Git Google.Chrome
```

**Linux:** install Node.js 22+, FFmpeg, Git and Chrome with your package manager.

> Tested on a Mac with Apple silicon. The commands are written for Windows and Linux too, but have not been tested there yet.

### 2. Install the skill

**Mac and Linux**

```bash
git clone https://github.com/mrguibbs/Motion-Awesome-Skill.git ~/.claude/skills/motion-awesome
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/mrguibbs/Motion-Awesome-Skill.git "$HOME\.claude\skills\motion-awesome"
```

### 3. Check that everything is ready

```bash
node ~/.claude/skills/motion-awesome/awesome.mjs check
```

### 4. Ask for a video

Open Claude Code in any folder, start a new session, and write what you want:

```text
Use motion-awesome to make a 15 second vertical video about my coffee shop.
My colour is #00C2A8 and my name is @mycoffee. Show me the preview first.
```

Claude writes the script and the scenes, shows you a preview picture, and gives you `final.mp4`.

## 💬 Prompts to copy

**Launch something**

```text
Use motion-awesome to make a 20 second vertical ad for my app. The screenshots are
in this folder. Write the script first and let me change it.
```

**An offer**

```text
Use motion-awesome. My course was 200 and is 150 until Friday. Open with a question
people ask me, answer it, show the price, and end with a "Join now" button.
```

**With your own voice**

```text
Use motion-awesome with my recordings line-1.m4a to line-6.m4a, one per scene.
Turn the captions on. Put soft music under it.
```

**Fix something**

```text
Scene 3 feels slow. Shorten its sentence and make the background dark.
```

## 🎬 How it works

<p align="center"><img src="docs/media/process.jpg" width="100%" alt="The four steps: write, speak, look, make"></p>

| Step | What happens | Command |
|---|---|---|
| 1. Write | Your script becomes a list of scenes in `video.json` | `new my-video` |
| 2. Speak | Your recordings, or your computer's voice, set the length of each scene | automatic |
| 3. Look | One picture with every scene. `draft` makes a half-size video, to feel the timing | `look my-video` |
| 4. Make | The final video with sound, `final.mp4`, and its captions | `make my-video` |

## 🛠️ Use it without Claude

It also works by hand. From the skill's folder:

```bash
node awesome.mjs new my-video
```

Open `videos/my-video/video.json` in any text editor and change the words. Then:

```bash
node awesome.mjs look videos/my-video
```

```bash
node awesome.mjs make videos/my-video
```

## 🧩 The ten scenes

<p align="center"><img src="docs/media/scenes.jpg" width="100%" alt="One picture of each of the ten scenes"></p>

| Scene | What the shape becomes |
|---|---|
| `hook` | The full stop of your first line |
| `ask` | A search bar with a question |
| `message` | A chat bubble, with an answer |
| `app` | A phone or window with your screenshot |
| `number` | A disc that counts up |
| `compare` | A bar in a chart |
| `checklist` | A card that ticks itself |
| `price` | A price tag, before and after |
| `media` | A frame for your photo or clip |
| `end` | The button, pressed |

Every option is explained in [docs/SCENES.md](docs/SCENES.md). The movement, colours and timing are in [docs/STYLE.md](docs/STYLE.md).

## 🎙️ The voice

| | How | Good for |
|---|---|---|
| **Your voice** | Put `"voice": "line-1.m4a"` in the scene | Everything, and the best result |
| **Your computer's voice** | Write the sentence in `"say"` | Drafts and timing |
| **No voice** | Leave both out | Text-led videos |

Before you publish a computer voice, check its licence. Apple's system voices, for example, are for personal, non-commercial use. No voice is included in this repo, and the vertical previews above, which play without sound, were timed with one.

To see the voices you have for a language:

```bash
node awesome.mjs voices en-US
```

## 🧰 Tech Stack

- **Skill:** [Claude Code](https://claude.com/claude-code), through `SKILL.md`
- **Runs on:** [Node.js](https://nodejs.org) 22+, plain JavaScript modules, no packages to install
- **Drawing:** the browser's own canvas, in one file, `awesome/motion.js`
- **Render:** [Google Chrome](https://www.google.com/chrome/) draws each frame, [FFmpeg](https://ffmpeg.org) makes the MP4
- **Font:** [Inter](https://rsms.me/inter/), included

## 📁 Project Structure

```text
Motion-Awesome-Skill/
├── SKILL.md              # what Claude reads to use this skill
├── awesome.mjs           # the command: check, new, look, draft, make, voices
├── awesome/              # the style
│   ├── motion.js         # the shape and its ten scenes
│   ├── page.css          # the font and the frame
│   ├── sound.mjs         # generates the effects and the backing track
│   └── voice.mjs         # asks your computer to read a sentence
├── examples/             # three videos you can copy
│   ├── starter/          # vertical, in English
│   ├── pt-br/            # vertical, in Portuguese, with captions
│   └── your-files/       # widescreen, with a screenshot, a photo and a clip
├── videos/               # your videos, never uploaded
├── docs/
│   ├── SCENES.md         # every scene and option
│   ├── STYLE.md          # the look, in numbers
│   └── media/            # images in this README and their sources
├── engine/               # frame renderer, by Tejas Makwana
├── vendor/               # the Inter font
├── LICENSE               # Apache-2.0
└── NOTICE                # credits
```

## 📜 Available Commands

```bash
node awesome.mjs check            # what is installed and what is missing
node awesome.mjs new my-video     # start a video
node awesome.mjs look  <folder>   # a picture of every scene
node awesome.mjs draft <folder>   # half-size video, for timing
node awesome.mjs make  <folder>   # final video with sound and captions.srt
node awesome.mjs voices pt-BR     # computer voices for a language
```

## ⚙️ Environment Variables

None are required.

```env
CHROME_PATH=/path/to/chrome   # only if Chrome is installed somewhere unusual
```

## 🩹 If something goes wrong

| What you see | What to do |
|---|---|
| Claude doesn't use the skill | Start a new session and write "use motion-awesome" |
| `MISSING` in the check | Install that program, open a new terminal, and check again |
| `Google Chrome not found` | Set `CHROME_PATH` to where Chrome is |
| `video.json has a typo` | Usually a missing comma or quote. Ask Claude to fix it |
| Text is too small | Use fewer words, or split lines with `\|` |
| A face is cut off | Set `focus` in the `media` scene: 0 left, 0.5 middle, 1 right |
| `no voice for` a language | Add that voice in your system settings, record the lines, or set `"narrator": false` |
| It is slow | Use `look` and `draft` while you work, and close heavy apps |

To update, run `git pull` in the skill's folder. To remove it, delete that folder.

## ⚠️ Bright, full-screen colour

The background changes colour with every scene. If that is too much for your audience, give neighbouring scenes the same `ground`, and use fewer, longer scenes.

## 🙏 Credits

The shape, scenes, sound and guides are by **[MrGuibbs](https://instagram.com/mrguibbs)**. The frame renderer in `engine/` comes from **[motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)** by **[Tejas Makwana](https://x.com/makwanatejas170)**. The font is [Inter](https://rsms.me/inter/). Everyone is listed in [NOTICE](NOTICE).

This is an independent project and contains no files from other motion packs or courses.

## 📄 License

[Apache-2.0](LICENSE). The videos you make are yours. The parts in `vendor/` keep their own open licences, listed in [NOTICE](NOTICE).
