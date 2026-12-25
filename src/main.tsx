import { render } from 'preact';
import './styles/base.css';
import './styles/app.css';
import { App } from './app';
import { applyTheme } from './store';
import { registerSW } from './offline';
import { unlockAudio } from './reel/engine';
import { unlockMusic } from './reel/music';

applyTheme();
registerSW();
// The first tap anywhere unlocks audio (needed on iPhone).
addEventListener('pointerdown', () => (unlockAudio(), unlockMusic()), { once: true, capture: true });
addEventListener('keydown', () => (unlockAudio(), unlockMusic()), { once: true, capture: true });
render(<App />, document.getElementById('app')!);
