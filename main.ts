import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = join(outputDir, 'entry.txt');

// Create directory recursively
await mkdir(outputDir, { recursive: true });

// Write the last words of the dying phone battery
const lastWords = '1%: "I’m a dying battery, and I’m about to give up. Remember to charge me before I croak!"';
await writeFile(filePath, lastWords, 'utf-8');

console.log('Wrote last words to entry.txt');