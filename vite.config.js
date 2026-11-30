import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [{
    name: 'copy-archive',
    apply: 'build',
    writeBundle({ dir }) {
      cpSync(resolve('Everything'), resolve(dir, 'Everything'), { recursive: true });
    },
  }],
});
