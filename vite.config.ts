import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/**
 * Writes sw.js after the bundle is built. The precache list is every emitted
 * file except audio (audio is cached per unit, on demand).
 */
function serviceWorker(): Plugin {
  return {
    name: 'se-sw',
    apply: 'build',
    generateBundle(_opts, bundle) {
      const files = Object.keys(bundle).filter((f) => !f.endsWith('.map'));
      const shell = ['./', ...files.map((f) => './' + f), './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
      const hash = createHash('sha1').update(shell.join('|')).digest('hex').slice(0, 10);
      const template = readFileSync('src/sw-template.js', 'utf8');
      const code = template.replaceAll('__VERSION__', hash).replaceAll('__SHELL__', JSON.stringify(shell));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: code });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [preact(), serviceWorker()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
  },
});
