// scripts/fetch-play-rating.js
// Reads the live rating of the PrepOne listing from Google Play and writes src/data/play-rating.json.
// The site never hard-codes a rating: Schema.jsx only emits aggregateRating when this file has real data.
// Runs before `npm run build`. If Play is unreachable, the last good value is kept.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '../src/data/play-rating.json');
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.solviq.prepone&hl=en_IN&gl=IN';

function keepExisting(reason) {
  const kept = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8').trim() : null;
  if (!kept) fs.writeFileSync(outPath, 'null\n', 'utf8');
  console.warn(`Play rating: ${reason}. ${kept ? 'Keeping the previous value.' : 'No rating will be published.'}`);
}

try {
  const res = await fetch(PLAY_URL, {
    headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36', 'accept-language': 'en-IN,en;q=0.9' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const match = html.match(/"aggregateRating"\s*:\s*\{[^}]*"ratingValue"\s*:\s*"?([\d.]+)"?[^}]*"ratingCount"\s*:\s*"?(\d+)"?/);
  if (!match) throw new Error('no aggregateRating in the Play page');
  const ratingValue = Math.round(parseFloat(match[1]) * 10) / 10;
  const ratingCount = parseInt(match[2], 10);
  if (!(ratingValue >= 1 && ratingValue <= 5) || !(ratingCount > 0)) throw new Error('rating out of range');
  fs.writeFileSync(outPath, JSON.stringify({ ratingValue, ratingCount, fetchedAt: new Date().toISOString().split('T')[0] }, null, 2) + '\n', 'utf8');
  console.log(`Play rating: ${ratingValue} from ${ratingCount} ratings`);
} catch (err) {
  keepExisting(err.message);
}
