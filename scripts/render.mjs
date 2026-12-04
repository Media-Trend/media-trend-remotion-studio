// Usage: npm run render -- videos/my-video.json out/my-video.mp4
// The JSON file holds any fields from src/content.ts; missing fields use defaults.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
const [cfg, out = 'out/video.mp4'] = process.argv.slice(2);
const args = ['remotion', 'render', 'src/index.ts', 'TrendVideo', out, '--codec=h264'];
if (cfg) { JSON.parse(fs.readFileSync(cfg, 'utf8')); args.push(`--props=${cfg}`); }
fs.mkdirSync('out', {recursive: true});
execFileSync('npx', args, {stdio: 'inherit'});
