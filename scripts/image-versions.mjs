// Writes src/data/generated-image-versions.json: a short content hash for every
// image in public/images/generated/ (and the portrait). Image URLs get ?v=<hash>,
// so replacing a file with the same name shows the new image right away instead
// of a browser-cached old one. Runs automatically before every build.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const versions = {};
const hash = (file) => crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 10);
const dir = 'public/images/generated';
for (const f of fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  versions[`generated/${f}`] = hash(path.join(dir, f));
}
versions['james-burns.jpg'] = hash('public/images/james-burns.jpg');
fs.writeFileSync('src/data/generated-image-versions.json', JSON.stringify(versions, null, 2) + '\n');
console.log(`[image-versions] ${Object.keys(versions).length} images`);
