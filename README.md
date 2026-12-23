# Remotion Lyric Video Agent (9:16)

Starter project for a vertical 1080x1920 lyric video. It includes timed lyric lines, animated typography, a procedural audio visualizer, background gradients, progress bar, and an audio track slot.

## Important
- This is a reusable template, not an automatic license to use copyrighted songs or lyrics.
- Add only audio and lyrics you own or are licensed/authorized to use.
- The supplied reference is a 42.5-second screen recording with a small embedded preview; exact visual details inside that preview are not fully legible. This project is a clean vertical lyric-video foundation and can be refined once clear reference frames are supplied.

## Files
- `src/Video.tsx`: main visual composition and animation.
- `src/lyrics.ts`: lyric text and timing in seconds.
- `src/Root.tsx`: canvas size, FPS, and duration.
- `public/audio/track.mp3`: put your authorized music file here.
- `public/images/background.jpg`: optional background image; uncomment the `Img` line in `Video.tsx` to use it.

## Run
Use Node.js 18.18+ or 20+ in a cloud development workspace (for example GitHub Codespaces opened in Chrome on Android):

```bash
npm install
```

Put an MP3 at `public/audio/track.mp3`, then preview:

```bash
npm run dev
```

Render:

```bash
npm run render
```

Output: `out/lyric-video.mp4`.

## Customize
1. Edit `src/lyrics.ts`. `start` and `end` are seconds from the beginning of the audio.
2. In `src/Root.tsx`, set `durationInFrames` to `audio duration in seconds * 30`.
3. Change `JUDUL LAGU` and `NAMA PENYANYI` in `src/Video.tsx`.
4. Optionally add `public/images/background.jpg` and uncomment the `Img` element.
5. Replace the gradient, typography, and visualizer in `src/Video.tsx` to match your preferred style.

## Phone-only workflow
1. Open GitHub in Chrome on Android and create a repository.
2. Upload this ZIP and extract it in a cloud workspace such as GitHub Codespaces.
3. Run the commands above in the terminal.
4. Open the forwarded Remotion Studio preview URL in Chrome.
5. Render in the cloud workspace and download the MP4 to the phone.

Rendering Remotion locally on Android is not a normal supported workflow; use a cloud Node.js workspace for rendering.
