import { lazy, Suspense } from 'preact/compat';
import { useEffect } from 'preact/hooks';
import { Clapperboard, House, Network, ScrollText, Target } from 'lucide-preact';
import { useRoute } from './router';
import { Loading, Toaster } from './components/ui';
import { Home } from './screens/Home';
import { unitStyle } from './useUnit';

const UnitPage = lazy(() => import('./screens/UnitPage').then((m) => ({ default: m.UnitPage })));
const TopicPage = lazy(() => import('./screens/TopicPage').then((m) => ({ default: m.TopicPage })));
const ReelsHub = lazy(() => import('./screens/ReelsHub').then((m) => ({ default: m.ReelsHub })));
const ReelRoute = lazy(() => import('./screens/ReelRoute').then((m) => ({ default: m.ReelRoute })));
const MapsHub = lazy(() => import('./screens/MapsHub').then((m) => ({ default: m.MapsHub })));
const MindMapScreen = lazy(() => import('./screens/MindMapScreen').then((m) => ({ default: m.MindMapScreen })));
const Practice = lazy(() => import('./screens/Practice').then((m) => ({ default: m.Practice })));
const Quiz = lazy(() => import('./screens/Quiz').then((m) => ({ default: m.Quiz })));
const Cards = lazy(() => import('./screens/Cards').then((m) => ({ default: m.Cards })));
const Written = lazy(() => import('./screens/Written').then((m) => ({ default: m.Written })));
const Mock = lazy(() => import('./screens/Mock').then((m) => ({ default: m.Mock })));
const CheatHub = lazy(() => import('./screens/Cheat').then((m) => ({ default: m.CheatHub })));
const CheatSheet = lazy(() => import('./screens/Cheat').then((m) => ({ default: m.CheatSheet })));
const Search = lazy(() => import('./screens/Search').then((m) => ({ default: m.Search })));
const Settings = lazy(() => import('./screens/Settings').then((m) => ({ default: m.Settings })));

const TABS = [
  { href: '#/', label: 'Home', icon: House, match: ['', 'unit', 'topic', 'search', 'settings'] },
  { href: '#/reels', label: 'Reels', icon: Clapperboard, match: ['reels', 'reel'] },
  { href: '#/maps', label: 'Mind maps', icon: Network, match: ['maps', 'map'] },
  { href: '#/practice', label: 'Practice', icon: Target, match: ['practice', 'quiz', 'cards', 'written', 'mock'] },
  { href: '#/cheat', label: 'Cheat sheet', icon: ScrollText, match: ['cheat'] },
];

function screen(path: string[], q: URLSearchParams) {
  const [a = '', b, c] = path;
  switch (a) {
    case '':
      return <Home />;
    case 'unit':
      return <UnitPage n={Number(b)} />;
    case 'topic':
      return <TopicPage id={b} />;
    case 'reels':
      return <ReelsHub />;
    case 'reel':
      return <ReelRoute n={Number(b)} i={Number(c) || 0} list={q.get('list')} />;
    case 'maps':
      return <MapsHub />;
    case 'map':
      return <MindMapScreen which={b || 'all'} />;
    case 'practice':
      return <Practice />;
    case 'quiz':
      return <Quiz which={b || 'mixed'} />;
    case 'cards':
      return <Cards which={b || 'all'} />;
    case 'written':
      return <Written n={Number(b) || 1} qid={q.get('q')} />;
    case 'mock':
      return <Mock kind={b || 'cie'} />;
    case 'cheat':
      return b ? <CheatSheet n={Number(b)} /> : <CheatHub />;
    case 'search':
      return <Search />;
    case 'settings':
      return <Settings />;
    default:
      return <NotFound />;
  }
}

function NotFound() {
  return (
    <main class="page stack">
      <h1>Page not found</h1>
      <a class="btn primary" href="#/">
        Go home
      </a>
    </main>
  );
}

export function App() {
  const r = useRoute();
  const top = r.path[0] || '';
  const inReel = top === 'reel';
  const unitN = ['unit', 'reel', 'map', 'quiz', 'cards', 'written', 'cheat'].includes(top) ? Number(r.path[1]) : top === 'topic' ? Number(r.path[1]?.slice(1, 2)) : 0;
  useEffect(() => {
    if (!inReel) window.scrollTo(0, 0);
  }, [r.href]);
  return (
    <div class={'shell' + (inReel ? '' : ' has-nav')} style={unitN ? unitStyle(unitN) : undefined}>
      <Suspense fallback={<Loading />}>
        <div key={r.path.slice(0, 2).join('/')} class={inReel ? '' : 'enter'}>
          {screen(r.path, r.query)}
        </div>
      </Suspense>
      {!inReel && (
        <nav class="nav" aria-label="Main">
          {TABS.map((t) => {
            const on = t.match.includes(top);
            const I = t.icon;
            return (
              <a key={t.href} href={t.href} aria-current={on ? 'page' : undefined}>
                <span class="nav-ic">
                  <I size={22} aria-hidden="true" />
                </span>
                {t.label}
              </a>
            );
          })}
        </nav>
      )}
      <Toaster />
    </div>
  );
}
