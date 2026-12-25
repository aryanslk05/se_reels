import { useMemo } from 'preact/hooks';
import { useUnit } from '../useUnit';
import { get } from '../store';
import { back } from '../router';
import { Failed, Loading } from '../components/ui';
import { ReelPlayer } from '../reel/ReelPlayer';
import '../styles/reel.css';

export function ReelRoute({ n, i, list }: { n: number; i: number; list: string | null }) {
  const { data: unit, error, retry } = useUnit(n);
  const order = useMemo(() => {
    if (!unit) return [];
    const all = unit.topics.map((_, k) => k).filter((k) => unit.topics[k].reel?.lines?.length);
    if (list === 'saved') {
      const s = all.filter((k) => get().saved.includes(unit.topics[k].id));
      return s.length ? s : all;
    }
    return all;
  }, [unit, list]);
  if (error) return <main class="page"><Failed retry={retry} /></main>;
  if (!unit) return <Loading />;
  if (!order.length) return <main class="page"><p class="muted">No reels in this unit yet. Use the topic pages and cheat sheet.</p><a class="btn" href={`#/unit/${n}`}>Back to the unit</a></main>;
  const start = Math.max(0, order.indexOf(i));
  const exit = () => back(`#/unit/${n}`);
  // keep the URL in step with the reel, so refresh and back work
  const onIndex = (pos: number) => {
    const want = `#/reel/${n}/${order[pos]}${list ? `?list=${list}` : ''}`;
    if (location.hash !== want) history.replaceState(null, '', want);
  };
  return <ReelPlayer key={`${n}-${list}`} unit={unit} order={order} start={start} onExit={exit} onIndex={onIndex} />;
}
