# Media Trend - Remotion Studio

Small studio that makes videos for the Media Trend channel with [Remotion](https://www.remotion.dev) and React.
Free to run. Nothing here uses paid services.

Included: a 15 second test video, "The Future of Artificial Intelligence" (1920x1080, 30 FPS, H.264 MP4, original soundtrack).
The chart numbers are sample data and the video says so on screen.

## Where things are
- `src/content.ts` : all texts and chart data (change this to change a video)
- `src/theme.ts` : colors and fonts
- `src/TrendVideo.tsx` : the scenes (intro, title, 5-bar chart, outro)
- `src/Root.tsx` : the Composition (reusable, takes the content as props)
- `videos/*.json` : one small file per video, only the fields you want to change
- `scripts/make-audio.mjs` : generates the original soundtrack

## Run on a computer
```
npm ci
npm run audio
npm run studio                                   # live preview
npm run render -- videos/example.json out/a.mp4  # make an MP4
```

## Make a new video from an Android phone (no computer)
1. Open this repo in the GitHub app or in Chrome (desktop site not needed).
2. Optional: add a new file in `videos/` (tap Add file > Create new file), for example `videos/ai-news.json`:
```
{"title": "My New Title", "subtitle": "My subtitle", "bars": [{"label":"A","value":10},{"label":"B","value":30},{"label":"C","value":50},{"label":"D","value":70},{"label":"E","value":90}]}
```
3. Go to **Actions > Render video > Run workflow**. Type the title and subtitle, or put `videos/ai-news.json` in the config box. Tap Run.
4. After about 3 to 5 minutes open the finished run and download the **video** artifact (a zip with `video.mp4`).
