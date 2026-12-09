// Writes the redirect list from src/data/navigation.js into vercel.json.
// Run after changing routes: npm run redirects (QA checks they are in sync).
import fs from 'node:fs';
import { redirects } from '../src/data/navigation.js';

const file = 'vercel.json';
const config = JSON.parse(fs.readFileSync(file, 'utf8'));
config.redirects = redirects.map(({ from, to }) => ({ source: from, destination: to, permanent: true }));
fs.writeFileSync(file, JSON.stringify(config, null, 2) + '\n');
console.log(`[redirects] ${redirects.length} redirects written to vercel.json`);
