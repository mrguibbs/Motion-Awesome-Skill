// voice.mjs - speaks each scene's "say" with the voice that is already in the computer, so the film can be timed to speech.
// For a published video, record yourself: put "voice": "line-1.m4a" in the scene and it is used instead.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const sh = (c, a) => spawnSync(c, a, { encoding: 'utf8' });
const BEST = { pt: ['Luciana', 'Fernanda', 'Felipe', 'Joana'], en: ['Samantha', 'Ava', 'Allison', 'Daniel'], es: ['Paulina', 'Mónica', 'Jorge'], fr: ['Thomas', 'Amélie'], it: ['Alice'], de: ['Anna'] };
export function voices(lang) { const l = lang.slice(0, 2).toLowerCase();
  if (process.platform === 'darwin') { const all = (sh('say', ['-v', '?']).stdout || '').split('\n').map((x) => /^(.+?)\s+([a-z]{2})[_-](\w+)\s+#/.exec(x)).filter((m) => m && m[2] === l).map((m) => ({ name: m[1].trim(), region: m[3] })), want = lang.split(/[-_]/)[1]?.toUpperCase(), rank = (v) => (want && v.region !== want ? 100 : 0) + ((i) => (i < 0 ? 50 : i))((BEST[l] || []).findIndex((b) => v.name.startsWith(b))); return all.sort((a, b) => rank(a) - rank(b)).map((v) => v.name); }
  if (process.platform === 'win32') return (sh('powershell', ['-NoProfile', '-Command', 'Add-Type -AssemblyName System.Speech; (New-Object System.Speech.Synthesis.SpeechSynthesizer).GetInstalledVoices() | % { $_.VoiceInfo.Culture.Name + "|" + $_.VoiceInfo.Name }']).stdout || '').split(/\r?\n/).filter((x) => x.toLowerCase().startsWith(l)).map((x) => x.split('|')[1]);
  return sh('espeak-ng', ['--version']).status === 0 ? [lang.toLowerCase()] : []; }
/* writes a sound file and returns its path. text goes through a file, so quotes and accents are safe */
export function speak(text, name, speed, base) { const txt = base + '.txt'; fs.writeFileSync(txt, (process.platform === 'win32' ? '\ufeff' : '') + text); let out = base + '.raw.wav', r;
  if (process.platform === 'darwin') { out = base + '.aiff'; r = sh('say', ['-v', name, '-r', String(Math.round(185 * speed)), '-o', out, '-f', txt]); }
  else if (process.platform === 'win32') { const q = (s) => "'" + s.replace(/'/g, "''") + "'"; r = sh('powershell', ['-NoProfile', '-Command', `Add-Type -AssemblyName System.Speech; $s = New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SelectVoice(${q(name)}); $s.Rate = ${Math.round((speed - 1) * 10)}; $s.SetOutputToWaveFile(${q(out)}); $s.Speak([IO.File]::ReadAllText(${q(txt)})); $s.Dispose()`]); }
  else r = sh('espeak-ng', ['-v', name, '-s', String(Math.round(165 * speed)), '-w', out, '-f', txt]);
  if (r.status !== 0 || !fs.existsSync(out)) throw new Error(`the voice "${name}" did not work. ${(r.stderr || '').slice(0, 200)}`); return out; }
