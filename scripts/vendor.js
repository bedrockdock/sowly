#!/usr/bin/env node
/* Haalt supabase-js via npm binnen en zet de gebundelde versie in docs/vendor, zodat sowly.eu
 * geen code van een CDN laadt. npm controleert de hash van het pakket tegen het register.
 * De versie komt uit SB_V in src/cloud.js. Gebruik: node scripts/vendor.js
 */
const { execSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const m = fs.readFileSync(path.join(root, 'src', 'cloud.js'), 'utf8').match(/const SB_V='([\d.]+)'/);
if (!m) throw new Error('SB_V niet gevonden in src/cloud.js');
const v = m[1];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sowly-vendor-'));
execSync(`npm pack @supabase/supabase-js@${v}`, { cwd: tmp, stdio: 'inherit' });
execSync(`tar xzf supabase-supabase-js-${v}.tgz`, { cwd: tmp });
const file = fs.readFileSync(path.join(tmp, 'package', 'dist', 'umd', 'supabase.js'));
const dest = path.join(root, 'docs', 'vendor');
fs.mkdirSync(dest, { recursive: true });
for (const f of fs.readdirSync(dest)) if (/^supabase-[\d.]+\.js$/.test(f)) fs.unlinkSync(path.join(dest, f));
fs.writeFileSync(path.join(dest, `supabase-${v}.js`), file);
console.log(`docs/vendor/supabase-${v}.js`, file.length, 'bytes, sha384-' + crypto.createHash('sha384').update(file).digest('base64'));
