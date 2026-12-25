import { useEffect, useState } from 'preact/hooks';


export interface Route {
  path: string[]; // "#/reel/1/3" → ["reel","1","3"]
  query: URLSearchParams;
  href: string;
}

function parse(): Route {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [p, q = ''] = raw.split('?');
  return { path: p.split('/').filter(Boolean), query: new URLSearchParams(q), href: '#' + raw };
}

export function useRoute(): Route {
  const [r, setR] = useState(parse);
  useEffect(() => {
    const on = () => setR(parse());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return r;
}

export function go(href: string, replace = false) {
  const h = href.startsWith('#') ? href : '#' + href;
  if (replace) {
    history.replaceState(null, '', h);
    skip = true;
    dispatchEvent(new HashChangeEvent('hashchange'));
  } else location.hash = h.slice(1);
}

// Count in-app navigations so "back" never leaves the app.
let depth = 0;
let skip = false;
addEventListener('hashchange', () => {
  if (skip) skip = false;
  else depth++;
});
export function back(fallback = '#/') {
  if (depth > 0) {
    depth -= 2; // the back navigation itself fires hashchange again
    history.back();
  } else go(fallback, true);
}
