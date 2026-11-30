// Presenter notes are private (lib/notes.ts is gitignored). If the file is missing,
// create it from the public stub so dev and build still work.
import { copyFileSync, existsSync } from 'node:fs';

if (!existsSync('lib/notes.ts')) {
  copyFileSync('lib/notes.example.ts', 'lib/notes.ts');
  console.log('lib/notes.ts not found: created an empty one from lib/notes.example.ts');
}
