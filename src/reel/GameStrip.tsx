/* Optional "background game" (off by default): a tiny auto-runner between the characters.
   It never covers the scene, captions or faces. Runs at ~30 fps and only while the reel plays. */
import { useEffect, useRef } from 'preact/hooks';

export function GameStrip({ running }: { running: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const run = useRef(running);
  run.current = running;
  useEffect(() => {
    const c = cv.current!;
    const g = c.getContext('2d')!;
    let raf = 0;
    let last = 0;
    let x = 0;
    let jump = 0;
    let vy = 0;
    let score = 0;
    const obs: { x: number; star: boolean }[] = [];
    const size = () => {
      const q = Math.min(2, devicePixelRatio || 1);
      c.width = c.clientWidth * q;
      c.height = c.clientHeight * q;
      g.setTransform(q, 0, 0, q, 0, 0);
    };
    size();
    const css = getComputedStyle(c);
    const ink = css.getPropertyValue('--text') || '#fff';
    const acc = css.getPropertyValue('--u') || '#f5a524';
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 33) return;
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const W = c.clientWidth;
      const H = c.clientHeight;
      if (run.current) {
        x += dt * 90;
        if (Math.random() < 0.02 && (!obs.length || obs[obs.length - 1].x < W - 70)) obs.push({ x: W + 10, star: Math.random() < 0.5 });
        obs.forEach((o) => (o.x -= dt * 90));
        // auto jump over bugs, collect stars
        const near = obs.find((o) => !o.star && o.x > 18 && o.x < 44);
        if (near && jump === 0) vy = 150;
        vy -= dt * 420;
        jump = Math.max(0, jump + vy * dt);
        if (jump === 0) vy = 0;
        for (let i = obs.length - 1; i >= 0; i--) {
          const o = obs[i];
          if (o.star && o.x < 30 && o.x > 10) {
            score++;
            obs.splice(i, 1);
          } else if (o.x < -12) obs.splice(i, 1);
        }
      }
      g.clearRect(0, 0, W, H);
      g.fillStyle = ink;
      g.globalAlpha = 0.25;
      g.fillRect(0, H - 6, W, 2);
      for (let i = 0; i < 6; i++) g.fillRect(((i * 40 - x) % W + W) % W, H - 3, 10, 2);
      g.globalAlpha = 1;
      obs.forEach((o) => {
        if (o.star) {
          g.fillStyle = acc;
          g.beginPath();
          g.arc(o.x, H - 22, 4, 0, 7);
          g.fill();
        } else {
          g.fillStyle = ink;
          g.fillRect(o.x - 4, H - 14, 8, 8);
        }
      });
      // runner: a small toast
      g.fillStyle = '#f4c57f';
      g.strokeStyle = '#b8651f';
      g.lineWidth = 2;
      const ry = H - 8 - 16 - jump;
      g.beginPath();
      g.roundRect(14, ry, 16, 16, 4);
      g.fill();
      g.stroke();
      g.fillStyle = ink;
      g.font = '700 11px system-ui';
      g.textAlign = 'right';
      g.fillText(String(score), W - 2, 12);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={cv} class="game-strip" aria-hidden="true" />;
}
