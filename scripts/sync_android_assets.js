import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(projectDir, 'standalone.html');
const dest = path.join(projectDir, 'android', 'app', 'src', 'main', 'assets', 'standalone.html');

fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(src, dest);
console.log('SUCCESS: Synchronized standalone.html to android/app/src/main/assets/standalone.html');
