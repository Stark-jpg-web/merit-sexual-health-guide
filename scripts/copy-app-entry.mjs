import { copyFileSync } from 'node:fs';

// Keep the Pages entry identical to the built application on Windows and Linux.
copyFileSync(new URL('../dist/app.html', import.meta.url), new URL('../dist/index.html', import.meta.url));
