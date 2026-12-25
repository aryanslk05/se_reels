/* Unit 1 reel scenes. Each scene shows exactly what the script says at each step cue. */
import {
  Activity, BadgeCheck, BookOpen, Bug, Building, Check, ClipboardList, Clock, Code, Cog, Cpu, Crown, Droplet, Eye, FileText, Flag, Gauge, Gift,
  Hospital, Laptop, Layers, Lock, MapPin, Monitor, Moon, Package, Puzzle, RefreshCw, Satellite, Scroll, Server, Shield, ShieldCheck, Store,
  Sun, Syringe, Telescope, Thermometer, Timer, User, Users, Wind, Wrench, CloudRain, Ban,
} from 'lucide-preact';
import { Arrow, At, Bob, Cam, Card, Cycle, Doc, Flow, Head, Mark, Person, Spin, T, W, type Scene } from '../sceneKit';

/* ---------------------------------------------------------------- 1 Professional software development */
const prof: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      <rect x={100} y={66} width={160} height={104} rx={10} fill="var(--surface-2)" stroke="currentColor" stroke-width={2.5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={116 + (i % 2) * 14} y={84 + i * 16} width={[90, 60, 100, 50, 76][i]} height={7} rx={3.5} fill={i % 2 ? 'var(--muted)' : 'var(--u)'} />
      ))}
      <path d="M80 182 L280 182 L268 170 L92 170 Z" fill="var(--surface-2)" stroke="currentColor" stroke-width={2.5} stroke-linejoin="round" />
      <Bob>
        <circle cx={284} cy={64} r={24} fill="var(--u)" />
        <T x={284} y={65} size={28} weight={800} fill="var(--u-ink)" display>
          ?
        </T>
      </Bob>
      <T x={180} y={230} size={19} display>
        Coder = software engineer?
      </T>
    </At>
    <Head step={step} s={2} u={4}>
      Software =
    </Head>
    <At step={step} s={2} u={4} from="left">
      <Card x={30} y={58} w={300} h={56} title="Programs" sub="the code" icon={Code} tone="accent" />
    </At>
    <At step={step} s={3} u={4} from="left">
      <Card x={30} y={124} w={300} h={56} title="+ Documentation" sub="user guide, design notes" icon={FileText} />
    </At>
    <At step={step} s={4} u={4} from="left">
      <Card x={30} y={190} w={300} h={56} title="+ Configuration data" sub="settings, server setup" icon={Cog} />
    </At>
    <Head step={step} s={5} u={5}>
      Every stage, not just coding
    </Head>
    <At step={step} s={5} u={5} from="fade">
      <line x1={40} y1={150} x2={320} y2={150} stroke="var(--line)" stroke-width={6} stroke-linecap="round" />
      <Flow x1={40} y1={150} x2={320} y2={150} n={2} dur={3} r={6} />
      {['Idea', 'Spec', 'Build', 'Test', 'Maintain'].map((l, i) => (
        <At key={l} step={step} s={5} delay={i * 350} from="pop">
          <circle cx={40 + i * 70} cy={150} r={15} fill={i === 2 ? 'var(--surface-2)' : 'var(--u)'} stroke="currentColor" stroke-width={2} />
          <T x={40 + i * 70} y={186} size={15}>
            {l}
          </T>
        </At>
      ))}
      <At step={step} s={5} delay={2000} from="down">
        <path d="M120 112 Q180 92 180 128" fill="none" stroke="currentColor" stroke-width={2} />
        <T x={120} y={102} size={14} weight={400} anchor="end">
          coding is one part
        </T>
        <T x={180} y={242} size={17} display>
          Software engineering = all five
        </T>
      </At>
    </At>
    <Head step={step} s={6} u={7}>
      Two kinds of product
    </Head>
    <At step={step} s={6} u={7} from="left">
      <rect x={16} y={56} width={158} height={196} rx={14} fill="var(--surface)" stroke="var(--line)" stroke-width={1.5} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={38 + i * 40} y={96} width={32} height={42} rx={4} fill={i === 1 ? 'var(--u)' : 'var(--surface-2)'} stroke="currentColor" stroke-width={1.6} />
          <rect x={38 + i * 40} y={150} width={32} height={42} rx={4} fill={i === 0 ? 'var(--u)' : 'var(--surface-2)'} stroke="currentColor" stroke-width={1.6} />
        </g>
      ))}
      <line x1={30} y1={140} x2={160} y2={140} stroke="currentColor" stroke-width={3} />
      <line x1={30} y1={194} x2={160} y2={194} stroke="currentColor" stroke-width={3} />
      <T x={95} y={218} size={17} display>
        Generic
      </T>
      <T x={95} y={238} size={13} weight={400}>
        sold to anyone
      </T>
    </At>
    <At step={step} s={7} u={7} from="right">
      <rect x={186} y={56} width={158} height={196} rx={14} fill="var(--u-soft)" stroke="var(--line)" stroke-width={1.5} />
      <Building x={225} y={82} width={80} height={80} stroke-width={1.6} aria-hidden="true" />
      <Person x={308} y={180} s={0.8} color="var(--u)" />
      <T x={265} y={218} size={17} display>
        Customized
      </T>
      <T x={265} y={238} size={13} weight={400}>
        one client: college ERP
      </T>
    </At>
    <Head step={step} s={8} u={8}>
      Good software is…
    </Head>
    {[
      ['Maintainable', Wrench],
      ['Dependable\n+ secure', Shield],
      ['Efficient', Gauge],
      ['Acceptable', Users],
    ].map(([l, I], i) => (
      <At key={i} step={step} s={8} u={8} delay={i * 650} from="pop">
        <Card x={20 + (i % 2) * 166} y={62 + Math.floor(i / 2) * 104} w={154} h={92} title={l as string} icon={I as never} tone={i === 0 ? 'accent' : 'plain'} />
      </At>
    ))}
    <Head step={step} s={9}>
      Four activities, every project
    </Head>
    <At step={step} s={9} from="fade">
      <Cycle cx={180} cy={168} r={92} labels={['Specification', 'Development', 'Validation', 'Evolution']} lit={0} step={step} s0={9} nodeW={124} together run />
    </At>
  </g>
);

/* ---------------------------------------------------------------- 2 Ethics */
const ethics: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      <Moon x={268} y={34} width={46} height={46} color="var(--u)" aria-hidden="true" />
      <circle cx={180} cy={146} r={70} fill="color-mix(in srgb, var(--bad) 75%, #000)" />
      <circle cx={180} cy={140} r={62} fill="var(--bad)" />
      <T x={180} y={140} size={22} weight={800} fill="#fff" display>
        RELEASE
      </T>
      <Doc x={34} y={70} w={52} h={64} />
      <Mark x={76} y={132} ok={false} />
      <T x={60} y={162} size={13}>
        testing
      </T>
      <T x={180} y={250} size={18} display>
        "Skip testing. Ship tonight."
      </T>
    </At>
    <At step={step} s={2} u={2} from="fade">
      <path d="M180 120 L160 262 L200 262 Z" fill="var(--surface-2)" stroke="currentColor" stroke-width={2} />
      <g class="tilt" style={{ transformOrigin: '180px 118px' }}>
        <line x1={60} y1={118} x2={300} y2={118} stroke="currentColor" stroke-width={5} stroke-linecap="round" />
        <path d="M60 118 L30 178 L90 178 Z" fill="none" stroke="currentColor" stroke-width={1.5} />
        <path d="M300 118 L270 178 L330 178 Z" fill="none" stroke="currentColor" stroke-width={1.5} />
        <rect x={22} y={178} width={76} height={34} rx={8} fill="var(--surface)" stroke="currentColor" stroke-width={2} />
        <T x={60} y={195} size={15}>
          Legal
        </T>
        <rect x={252} y={178} width={96} height={34} rx={8} fill="var(--u)" />
        <T x={300} y={195} size={14} fill="var(--u-ink)">
          Responsible
        </T>
      </g>
      <circle cx={180} cy={118} r={7} fill="currentColor" />
      <T x={180} y={40} size={19} display>
        Legal is not enough
      </T>
    </At>
    <Head step={step} s={3} u={6}>
      Four duties
    </Head>
    {[
      ['Confidentiality', 'keep secrets', Lock],
      ['Competence', 'only work you can do', BadgeCheck],
      ['Intellectual\nproperty', 'patents, copyright', Scroll],
      ['Computer\nmisuse', 'never harm systems', Bug],
    ].map(([t, sub, I], i) => (
      <At key={i} step={step} s={3 + i} u={6} from="pop">
        <Card x={14 + (i % 2) * 170} y={56 + Math.floor(i / 2) * 116} w={162} h={104} title={t as string} sub={sub as string} icon={I as never} tone={step === 3 + i ? 'accent' : 'plain'} size={14} />
      </At>
    ))}
    <At step={step} s={7} u={7} from="pop">
      <BookOpen x={120} y={52} width={120} height={120} stroke-width={1.4} color="var(--u)" aria-hidden="true" />
      <T x={180} y={200} size={22} display>
        ACM / IEEE code
      </T>
      <T x={180} y={230} size={16} weight={400}>
        8 principles
      </T>
    </At>
    <At step={step} s={8} u={8} from="fade">
      <circle cx={180} cy={164} r={46} fill="var(--u)" />
      <T x={180} y={164} size={17} weight={800} fill="var(--u-ink)" display>
        PUBLIC
      </T>
      {['Client +\nemployer', 'Product', 'Judgment', 'Management', 'Profession', 'Colleagues', 'Self'].map((l, i) => {
        const a = -Math.PI / 2 + ((i + 0.5) / 7) * Math.PI * 2;
        const x = 180 + Math.cos(a) * 112;
        const y = 164 + Math.sin(a) * 104;
        return (
          <At key={l} step={step} s={8} delay={600 + i * 380} from="pop">
            <Card x={x - 50} y={y - (l.includes('\n') ? 20 : 15)} w={100} h={l.includes('\n') ? 40 : 30} title={l} size={12.5} />
          </At>
        );
      })}
    </At>
    <At step={step} s={9} from="up">
      <Doc x={110} y={56} w={120} h={150} lines={0} />
      <T x={170} y={102} size={15}>
        Untested
      </T>
      <T x={170} y={124} size={15}>
        software can
      </T>
      <T x={170} y={146} size={15}>
        hurt people.
      </T>
      <Mark x={232} y={204} r={22} />
      <T x={180} y={250} size={18} display>
        Say it in writing
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 3 Case studies */
const cases: Scene = ({ step }) => (
  <g>
    <Head step={step} s={1} u={1}>
      Four case studies
    </Head>
    {[Syringe, Hospital, Wind, Laptop].map((I, i) => (
      <At key={i} step={step} s={1} u={1} delay={i * 250} from="pop">
        <rect x={20 + (i % 2) * 166} y={58 + Math.floor(i / 2) * 110} width={154} height={98} rx={14} fill="var(--surface)" stroke="var(--line)" stroke-width={1.5} />
        <I x={77 + (i % 2) * 166} y={78 + Math.floor(i / 2) * 110} width={40} height={40} color="var(--u)" aria-hidden="true" />
        <T x={97 + (i % 2) * 166} y={136 + Math.floor(i / 2) * 110} size={15}>
          {String(i + 1)}
        </T>
      </At>
    ))}
    <Head step={step} s={2} u={3}>
      1. Insulin pump
    </Head>
    <At step={step} s={2} u={3} from="up">
      <Card x={14} y={96} w={96} h={70} title="Sensor" icon={Activity} size={14} />
      <Card x={132} y={96} w={96} h={70} title="Software" icon={Cpu} size={14} />
      <Card x={250} y={96} w={96} h={70} title="Pump" icon={Syringe} tone="accent" size={14} />
      <T x={180} y={70} size={14} weight={400}>
        embedded system
      </T>
    </At>
    <At step={step} s={3} u={3} from="fade">
      <Arrow x1={112} y1={131} x2={130} y2={131} />
      <Arrow x1={230} y1={131} x2={248} y2={131} />
      <Flow x1={62} y1={180} x2={180} y2={180} n={3} dur={1.4} />
      <Flow x1={180} y1={180} x2={298} y2={180} n={3} dur={1.4} />
      <Bob dur={1.2}>
        <Droplet x={286} y={192} width={26} height={26} color="var(--u)" fill="var(--u)" aria-hidden="true" />
      </Bob>
      <At step={step} s={3} delay={3200} from="pop">
        <Card x={90} y={226} w={180} h={44} title="Safety-critical" icon={ShieldCheck} tone="bad" size={15} />
      </At>
    </At>
    <Head step={step} s={4} u={5}>
      2. Mentcare
    </Head>
    <At step={step} s={4} u={5} from="up">
      <Card x={14} y={74} w={110} h={64} title="Clinic" icon={Hospital} size={14} />
      <Card x={236} y={74} w={110} h={64} title="Server" icon={Server} size={14} />
      <line x1={124} y1={106} x2={236} y2={106} stroke="currentColor" stroke-width={3} stroke-dasharray="7 6" />
      <T x={180} y={164} size={14} weight={400}>
        patient records for mental health care
      </T>
    </At>
    <At step={step} s={5} u={5} from="pop">
      <Mark x={180} y={106} ok={false} />
      <Card x={90} y={192} w={180} h={64} title="Local copy" sub="works offline" icon={Laptop} tone="accent" />
    </At>
    <Head step={step} s={6} u={7}>
      3. Weather station
    </Head>
    <At step={step} s={6} u={7} from="up">
      <line x1={100} y1={110} x2={100} y2={268} stroke="currentColor" stroke-width={4} />
      <path d="M70 268 L130 268" stroke="currentColor" stroke-width={4} />
      <g transform="translate(100 104)">
        <Spin dur={1.4}>
          <circle r={4} fill="currentColor" />
          {[0, 120, 240].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <line x1={0} y1={0} x2={26} y2={0} stroke="currentColor" stroke-width={3} />
              <circle cx={28} cy={0} r={6} fill="var(--u)" />
            </g>
          ))}
        </Spin>
      </g>
      <Sun x={30} y={52} width={34} height={34} color="var(--u)" aria-hidden="true" />
      <CloudRain x={140} y={58} width={34} height={34} aria-hidden="true" />
      <Thermometer x={112} y={170} width={30} height={30} aria-hidden="true" />
      <T x={100} y={288} size={13} weight={400}>
        remote, solar powered
      </T>
    </At>
    <At step={step} s={7} u={7} from="right">
      <Satellite x={268} y={50} width={56} height={56} color="var(--u)" aria-hidden="true" />
      <Flow x1={120} y1={150} x2={290} y2={90} n={4} dur={1.6} />
      <Card x={196} y={176} w={150} h={64} title="Wind, rain," sub="temperature data" />
    </At>
    <Head step={step} s={8} u={9}>
      4. iLearn
    </Head>
    <At step={step} s={8} u={9} from="up">
      <rect x={90} y={56} width={180} height={226} rx={18} fill="var(--surface-2)" stroke="currentColor" stroke-width={2.5} />
      {[0, 1, 2, 3, 4, 5].map((i) =>
        i === 4 ? null : (
          <rect key={i} x={112 + (i % 2) * 74} y={78 + Math.floor(i / 2) * 64} width={62} height={52} rx={10} fill={i === 0 ? 'var(--u)' : 'var(--surface)'} stroke="var(--line)" stroke-width={1.5} />
        )
      )}
      <T x={180} y={296} size={13} weight={400}>
        learning tools for schools
      </T>
    </At>
    <At step={step} s={8} u={8} from="fade">
      <rect x={112} y={206} width={62} height={52} rx={10} fill="var(--surface)" stroke="var(--line)" stroke-width={1.5} />
    </At>
    <At step={step} s={9} u={9} from="right">
      <rect x={112} y={206} width={62} height={52} rx={10} fill="var(--u)" />
      <Check x={131} y={220} width={24} height={24} color="var(--u-ink)" aria-hidden="true" />
      <T x={306} y={232} size={13} weight={400} anchor="middle">
        swap a tool
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 4 Process models */
const STAIR = ['Requirements', 'Design', 'Code + unit test', 'Integrate + test', 'Operate + maintain'];
const models: Scene = ({ step }) => (
  <g>
    <Head step={step} s={1} u={1}>
      Three process models
    </Head>
    {[
      ['Waterfall', 'plan everything first', Droplet],
      ['Incremental', 'build in versions', Layers],
      ['Integration +\nconfiguration', 'reuse parts', Puzzle],
    ].map(([t, s, I], i) => (
      <At key={i} step={step} s={1} u={1} delay={i * 300} from="left">
        <Card x={30} y={56 + i * 78} w={300} h={66} title={t as string} sub={s as string} icon={I as never} tone={i === 0 ? 'accent' : 'plain'} size={15} />
      </At>
    ))}
    <Head step={step} s={2} u={8}>
      Waterfall
    </Head>
    {STAIR.map((l, i) => (
      <At key={l} step={step} s={3 + i} u={8} from="down">
        <Card x={10 + i * 50} y={48 + i * 46} w={140} h={38} title={l} tone={step === 3 + i ? 'accent' : 'plain'} size={13.5} />
      </At>
    ))}
    <At step={step} s={7} u={8} from="fade">
      <Flow x1={150} y1={67} x2={340} y2={260} n={5} dur={2.2} r={5} color="#59a8ff" />
    </At>
    <At step={step} s={8} u={8} from="pop">
      <Card x={10} y={238} w={186} h={44} title="Large, safety-critical" icon={ShieldCheck} size={13.5} />
    </At>
    <Head step={step} s={9} u={9}>
      Incremental
    </Head>
    {[60, 110, 170].map((h, i) => (
      <At key={i} step={step} s={9} u={9} delay={i * 900} from="up">
        <rect x={50 + i * 100} y={262 - h} width={70} height={h} rx={10} fill={i === 2 ? 'var(--u)' : 'var(--u-soft)'} stroke="currentColor" stroke-width={2} />
        <T x={85 + i * 100} y={280} size={15}>
          {`v${i + 1}`}
        </T>
        {i < 2 && (
          <At step={step} s={9} delay={i * 900 + 500} from="fade">
            <path d={`M${100 + i * 100} ${250 - h - 14} Q${135 + i * 100} ${230 - h - 40} ${170 + i * 100} ${240 - h - 40}`} fill="none" stroke="currentColor" stroke-width={2} stroke-dasharray="5 4" />
            <T x={135 + i * 100} y={212 - h - 30} size={12} weight={400}>
              feedback
            </T>
          </At>
        )}
      </At>
    ))}
    <Head step={step} s={10} u={10}>
      Integration + configuration
    </Head>
    <At step={step} s={10} u={10} from="pop">
      <Card x={120} y={140} w={120} h={60} title="Your app" tone="accent" />
    </At>
    {[
      ['Payment', 20, 60, 'left'],
      ['Maps', 240, 60, 'right'],
      ['Login', 130, 236, 'down'],
    ].map(([l, x, y, f], i) => (
      <At key={l as string} step={step} s={10} u={10} delay={500 + i * 500} from={f as 'left'}>
        <Card x={x as number} y={y as number} w={100} h={50} title={l as string} icon={Puzzle} size={14} />
      </At>
    ))}
    <At step={step} s={10} u={10} delay={2000} from="fade">
      <Arrow x1={110} y1={112} x2={140} y2={138} />
      <Arrow x1={250} y1={112} x2={220} y2={138} />
      <Arrow x1={180} y1={234} x2={180} y2={204} />
    </At>
    <Head step={step} s={11}>
      Big projects mix them
    </Head>
    <At step={step} s={11} from="pop">
      {[Droplet, Layers, Puzzle].map((I, i) => (
        <g key={i}>
          <circle cx={70 + i * 110} cy={160} r={42} fill={i === 1 ? 'var(--u)' : 'var(--surface)'} stroke="currentColor" stroke-width={2} />
          <I x={52 + i * 110} y={142} width={36} height={36} color={i === 1 ? 'var(--u-ink)' : 'currentColor'} aria-hidden="true" />
          {i < 2 && (
            <T x={125 + i * 110} y={160} size={26} weight={800}>
              +
            </T>
          )}
        </g>
      ))}
    </At>
  </g>
);

/* ---------------------------------------------------------------- 5 Process activities (camera travels along a road) */
const station = (i: number) => i * 240;
const activities: Scene = ({ step }) => (
  <g>
    <Cam step={step} map={{ 1: [-50, 96, 0.38], 2: [0, 0, 1], 4: [-240, 0, 1], 6: [-480, 0, 1], 10: [-720, 0, 1], 11: [-50, 64, 0.38] }}>
      <line x1={180} y1={80} x2={900} y2={80} stroke="var(--line)" stroke-width={10} stroke-linecap="round" />
      <Flow x1={180} y1={80} x2={900} y2={80} n={4} dur={6} r={6} />
      {['Specification', 'Design + code', 'Validation', 'Evolution'].map((l, i) => {
        const on = step >= [2, 4, 6, 10][i];
        return (
          <g key={l}>
            <circle cx={station(i) + 180} cy={80} r={30} fill={on ? 'var(--u)' : 'var(--surface-2)'} stroke="currentColor" stroke-width={2.5} />
            <T x={station(i) + 180} y={80} size={22} weight={800} fill={on ? 'var(--u-ink)' : 'currentColor'} display>
              {String(i + 1)}
            </T>
            <At step={step} s={[2, 4, 6, 10][i]} from="down">
              <T x={station(i) + 180} y={134} size={21} display>
                {l}
              </T>
            </At>
          </g>
        );
      })}
      {['Elicit', 'Write', 'Check'].map((l, i) => (
        <At key={l} step={step} s={3} delay={i * 500} from="up">
          <Card x={18 + i * 112} y={176} w={100} h={48} title={l} size={15} tone={i === 0 ? 'accent' : 'plain'} />
          {i < 2 && <Arrow x1={119 + i * 112} y1={200} x2={129 + i * 112} y2={200} />}
        </At>
      ))}
      {['Architecture', 'Database', 'Interface', 'Components'].map((l, i) => (
        <At key={l} step={step} s={5} delay={i * 450} from="pop">
          <Card x={240 + 24 + (i % 2) * 160} y={164 + Math.floor(i / 2) * 58} w={150} h={48} title={l} size={14} />
        </At>
      ))}
      {['Component', 'System', 'Customer'].map((l, i) => (
        <At key={l} step={step} s={7 + i} from="left">
          <Card x={480 + 40 + i * 0} y={162 + i * 44} w={240} h={38} title={l + ' testing'} size={14} tone={step === 7 + i ? 'accent' : 'plain'} />
          <Mark x={480 + 300} y={181 + i * 44} r={11} />
        </At>
      ))}
      <At step={step} s={10} from="up">
        <Card x={720 + 60} y={170} w={240} h={60} title="Business changes" sub="so the software changes" icon={RefreshCw} />
      </At>
    </Cam>
    <At step={step} s={11} from="up">
      <path d="M326 184 Q326 236 180 236 Q34 236 34 190" fill="none" stroke="var(--u)" stroke-width={4} stroke-dasharray="8 7" />
      <Arrow x1={34} y1={196} x2={34} y2={176} color="var(--u)" w={4} />
      <T x={180} y={272} size={19} display>
        Software is never finished
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 6 Coping with change */
const change: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      <Doc x={110} y={60} w={140} h={170} lines={8} />
      <path d="M100 60 L260 230 M260 60 L100 230" stroke="var(--bad)" stroke-width={10} stroke-linecap="round" />
      <Clock x={270} y={40} width={48} height={48} color="var(--u)" aria-hidden="true" />
      <T x={180} y={262} size={18} display>
        2 weeks of work: redone
      </T>
    </At>
    <Head step={step} s={2} u={2}>
      Rework = redo finished work
    </Head>
    {['Analysis', 'Design', 'Code', 'Tests'].map((l, i) => (
      <At key={l} step={step} s={2} u={2} delay={i * 450} from="left">
        <Card x={60} y={60 + i * 56} w={240} h={46} title={'Redo ' + l.toLowerCase()} icon={RefreshCw} tone={i === 3 ? 'bad' : 'plain'} size={15} />
      </At>
    ))}
    <Head step={step} s={3} u={4}>
      Two ways to cope
    </Head>
    <At step={step} s={3} u={4} from="left">
      <Card x={14} y={60} w={162} h={186} title="Anticipate" sub="predict change early" icon={Telescope} tone={step === 3 ? 'accent' : 'plain'} />
    </At>
    <At step={step} s={4} u={4} from="right">
      <Card x={184} y={60} w={162} h={186} title="Tolerate" sub="make change cheap" icon={ShieldCheck} tone="accent" />
    </At>
    <Head step={step} s={5} u={6}>
      Prototype
    </Head>
    <At step={step} s={5} u={6} from="pop">
      <rect x={154} y={122} width={52} height={92} rx={9} fill="var(--surface)" stroke="currentColor" stroke-width={2} stroke-dasharray="5 4" />
      <rect x={162} y={134} width={36} height={14} rx={3} fill="var(--u)" />
      <rect x={162} y={154} width={36} height={8} rx={3} fill="var(--line)" />
      <rect x={162} y={168} width={24} height={8} rx={3} fill="var(--line)" />
      <rect x={162} y={190} width={36} height={14} rx={7} fill="var(--line)" />
    </At>
    <At step={step} s={6} u={6} from="fade">
      <Cycle cx={180} cy={168} r={100} labels={['Objectives', 'Functionality', 'Develop', 'Evaluate']} lit={0} step={step} s0={6} nodeW={118} together run />
    </At>
    <Head step={step} s={7} u={8}>
      Incremental delivery
    </Head>
    <At step={step} s={7} u={8} from="fade">
      <line x1={10} y1={226} x2={290} y2={226} stroke="currentColor" stroke-width={4} />
      <Person x={322} y={212} s={1.3} color="var(--u)" />
      {[0, 1, 2].map((i) => (
        <At key={i} step={step} s={7} delay={i * 700} from="left">
          <Card x={196 - i * 92} y={156} w={84} h={64} title={`Part ${i + 1}`} icon={Package} tone={i === 0 && step >= 8 ? 'accent' : 'plain'} size={13} />
        </At>
      ))}
    </At>
    <At step={step} s={8} u={8} from="down">
      <T x={238} y={128} size={15}>
        most important first
      </T>
      <path d="M238 140 L238 152" stroke="currentColor" stroke-width={2} />
    </At>
    <At step={step} s={9} from="up">
      <Doc x={120} y={50} w={120} h={150} lines={9} />
      <T x={180} y={222} size={16}>
        Contract: full spec on day 1
      </T>
      <Mark x={232} y={190} ok={false} r={20} />
      <T x={180} y={254} size={14} weight={400}>
        does not fit incremental delivery
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 7 Process improvement */
const LEVELS = ['1 Initial', '2 Managed', '3 Defined', '4 Quantitatively\nmanaged', '5 Optimizing'];
const improve: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      <rect x={60} y={52} width={240} height={190} rx={14} fill="var(--surface)" stroke="currentColor" stroke-width={2} />
      <rect x={60} y={52} width={240} height={36} rx={14} fill="var(--u)" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect x={76 + (i % 4) * 54} y={100 + Math.floor(i / 4) * 44} width={44} height={34} rx={6} fill="var(--surface-2)" />
          {[2, 5, 7, 10].includes(i) && <Mark x={98 + (i % 4) * 54} y={117 + Math.floor(i / 4) * 44} ok={false} r={11} />}
        </g>
      ))}
      <T x={180} y={268} size={17} display>
        Deadlines missed again
      </T>
    </At>
    <Head step={step} s={2} u={5}>
      Improvement cycle
    </Head>
    <At step={step} s={2} u={5} from="fade">
      <Cycle cx={180} cy={170} r={92} labels={['Measure', 'Analyse', 'Change']} lit={step - 2} step={step} s0={3} nodeW={112} run={step >= 5} />
      <g transform="translate(160 150)">
        {step >= 3 && step < 5 && <Gauge width={40} height={40} color="var(--muted)" aria-hidden="true" />}
        {step >= 5 && <Wrench width={40} height={40} color="var(--u)" aria-hidden="true" />}
      </g>
    </At>
    <Head step={step} s={6} u={6}>
      Two approaches
    </Head>
    <At step={step} s={6} u={6} from="left">
      <Card x={14} y={66} w={162} h={170} title="Maturity" sub="levels + process control" icon={Layers} tone="accent" />
    </At>
    <At step={step} s={6} u={6} delay={500} from="right">
      <Card x={184} y={66} w={162} h={170} title="Agile" sub="small steps, less overhead" icon={RefreshCw} />
    </At>
    <Head step={step} s={7} u={12}>
      SEI CMMI levels
    </Head>
    {LEVELS.map((l, i) => (
      <g key={l}>
        <At step={step} s={7} u={12} from="fade">
          <rect x={10 + i * 56} y={232 - i * 42} width={100} height={38} rx={8} fill="none" stroke="var(--line)" stroke-width={2} stroke-dasharray="5 5" />
        </At>
        <At step={step} s={8 + i} u={12} from="pop">
          <Card x={10 + i * 56} y={232 - i * 42} w={100} h={38} title={l} tone={step === 8 + i ? 'accent' : 'plain'} size={12} />
        </At>
      </g>
    ))}
    <At step={step} s={8} u={12} from="fade">
      <g class="mover" style={{ transform: `translate(${Math.min(4, Math.max(0, step - 8)) * 56}px, ${-Math.min(4, Math.max(0, step - 8)) * 42}px)` }}>
        <Flag x={44} y={194} width={32} height={32} color="var(--u)" stroke-width={2.4} aria-hidden="true" />
      </g>
    </At>
    <Head step={step} s={13}>
      Agile approach
    </Head>
    <At step={step} s={13} from="fade">
      {[0, 1, 2, 3].map((i) => (
        <At key={i} step={step} s={13} delay={i * 450} from="pop">
          <circle cx={60 + i * 80} cy={220 - i * 36} r={28} fill={i === 3 ? 'var(--u)' : 'var(--surface)'} stroke="currentColor" stroke-width={2} />
          <g transform={`translate(${48 + i * 80} ${208 - i * 36})`}>
            <Spin dur={3}>
              <RefreshCw width={24} height={24} color={i === 3 ? 'var(--u-ink)' : 'currentColor'} aria-hidden="true" />
            </Spin>
          </g>
        </At>
      ))}
      <T x={180} y={278} size={16} weight={400}>
        improve in small steps, cut overheads
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 8 Agile methods */
const VALUES = [
  ['Individuals +\ninteractions', 'Processes\n+ tools'],
  ['Working\nsoftware', 'Comprehensive\ndocuments'],
  ['Customer\ncollaboration', 'Contract\nnegotiation'],
  ['Responding\nto change', 'Following\na plan'],
];
const agile: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      {[0, 1, 2].map((i) => (
        <rect key={i} x={50 + i * 10} y={70 - i * 10} width={110} height={150} rx={8} fill="var(--surface)" stroke="currentColor" stroke-width={2} />
      ))}
      <T x={125} y={134} size={17} display>
        PLAN
      </T>
      <T x={125} y={160} size={14} weight={400}>
        6 months
      </T>
      <Person x={280} y={210} s={1.4} />
      <circle cx={262} cy={118} r={8} fill="var(--surface-2)" stroke="currentColor" stroke-width={1.5} />
      <rect x={232} y={50} width={96} height={58} rx={20} fill="var(--surface-2)" stroke="currentColor" stroke-width={1.5} />
      <path d="M262 62 l18 32 h-36 Z" fill="var(--u)" />
      <T x={180} y={268} size={17} display>
        By then, needs changed
      </T>
    </At>
    <Head step={step} s={2} u={2}>
      Small, frequent releases
    </Head>
    <At step={step} s={2} u={2} from="fade">
      <line x1={20} y1={200} x2={340} y2={200} stroke="currentColor" stroke-width={3} />
      {[0, 1, 2, 3].map((i) => (
        <At key={i} step={step} s={2} delay={i * 550} from="pop">
          <circle cx={60 + i * 80} cy={200} r={22} fill="var(--surface)" stroke="currentColor" stroke-width={2} />
          <g transform={`translate(${48 + i * 80} 188)`}>
            <RefreshCw width={24} height={24} aria-hidden="true" />
          </g>
          <Bob>
            <Package x={46 + i * 80} y={128} width={28} height={28} color="var(--u)" aria-hidden="true" />
          </Bob>
          <T x={60 + i * 80} y={240} size={13} weight={400}>
            {`week ${2 + i * 2}`}
          </T>
        </At>
      ))}
    </At>
    <Head step={step} s={3} u={7}>
      Agile manifesto
    </Head>
    {VALUES.map(([l, r], i) => (
      <At key={i} step={step} s={4 + i} u={7} from="left">
        <Card x={10} y={52 + i * 60} w={146} h={52} title={l} tone="accent" size={13.5} />
        <T x={180} y={78 + i * 60} size={13} weight={400}>
          over
        </T>
        <g opacity={0.55}>
          <Card x={204} y={52 + i * 60} w={146} h={52} title={r} size={13.5} />
        </g>
      </At>
    ))}
    <Head step={step} s={8} u={9}>
      Five principles
    </Head>
    {[
      ['Customer involvement', Users],
      ['Incremental delivery', Package],
      ['People, not process', User],
      ['Embrace change', RefreshCw],
      ['Maintain simplicity', Check],
    ].map(([l, I], i) => (
      <At key={i} step={step} s={i < 4 ? 8 : 9} u={9} delay={i < 4 ? i * 550 : 0} from="left">
        <Card x={30} y={50 + i * 48} w={300} h={40} title={l as string} icon={I as never} tone={i === 4 ? 'accent' : 'plain'} size={14.5} />
      </At>
    ))}
    <Head step={step} s={10}>
      Where agile fits
    </Head>
    <At step={step} s={10} from="up">
      <Card x={30} y={58} w={300} h={56} title="Small or medium product" icon={Package} />
      <Mark x={312} y={86} r={12} />
      <Card x={30} y={124} w={300} h={56} title="Customer stays involved" icon={Users} />
      <Mark x={312} y={152} r={12} />
      <Card x={30} y={198} w={300} h={64} title="Campus food app" sub="startup example" icon={Store} tone="accent" />
    </At>
  </g>
);

/* ---------------------------------------------------------------- 9 Plan-driven vs agile */
const SLIDERS = [
  ['Requirements', 'stable', 'changing'],
  ['Size', 'many teams', 'one small team'],
  ['Risk', 'safety-critical', 'low risk'],
  ['Customer', 'rarely there', 'every week'],
];
const planagile: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      <Card x={14} y={80} w={140} h={130} title="Plan-driven" icon={ClipboardList} />
      <Card x={206} y={80} w={140} h={130} title="Agile" icon={RefreshCw} tone="accent" />
      <T x={180} y={146} size={26} weight={800} display>
        vs
      </T>
      <T x={180} y={250} size={17} display>
        Which fits this project?
      </T>
    </At>
    <Head step={step} s={2} u={3}>
      Plan-driven: separate stages
    </Head>
    {['Require-\nments', 'Design', 'Code'].map((l, i) => (
      <At key={l} step={step} s={2} u={3} delay={i * 300} from="up">
        <Card x={14 + i * 120} y={90} w={92} h={60} title={l} size={14} tone={i === 0 ? 'accent' : 'plain'} />
      </At>
    ))}
    <At step={step} s={3} u={3} from="fade">
      <Arrow x1={108} y1={120} x2={132} y2={120} />
      <Arrow x1={228} y1={120} x2={252} y2={120} />
      {[0, 1, 2].map((i) => (
        <At key={i} step={step} s={3} delay={i * 400} from="down">
          <Doc x={40 + i * 120} y={170} w={40} h={50} lines={3} />
        </At>
      ))}
      <T x={180} y={262} size={15} weight={400}>
        a signed-off document at each stage
      </T>
    </At>
    <Head step={step} s={4} u={5}>
      Agile: together, in loops
    </Head>
    <At step={step} s={4} u={5} from="up">
      <Card x={14} y={150} w={130} h={64} title="Requirements" size={14} />
      <Card x={216} y={150} w={130} h={64} title="Design + code" size={14} tone="accent" />
      <path d="M144 166 Q180 136 216 166" fill="none" stroke="currentColor" stroke-width={2.4} />
      <path d="M216 198 Q180 228 144 198" fill="none" stroke="currentColor" stroke-width={2.4} />
      <Flow x1={150} y1={160} x2={210} y2={160} n={2} dur={1.2} />
      <Flow x1={210} y1={204} x2={150} y2={204} n={2} dur={1.2} />
    </At>
    <At step={step} s={5} u={5} from="down">
      <Person x={180} y={86} s={1.3} color="var(--u)" />
      <T x={180} y={120} size={14} weight={400}>
        customer, every few weeks
      </T>
    </At>
    <Head step={step} s={6} u={9}>
      How to choose
    </Head>
    <At step={step} s={6} u={9} from="fade">
      <T x={40} y={56} size={13} anchor="start">
        PLAN-DRIVEN
      </T>
      <T x={320} y={56} size={13} anchor="end" fill="var(--u-text)">
        AGILE
      </T>
    </At>
    {SLIDERS.map(([k, a, b], i) => (
      <At key={k} step={step} s={6 + i} u={9} from="left">
        <T x={180} y={84 + i * 56} size={15}>
          {k}
        </T>
        <line x1={40} y1={104 + i * 56} x2={320} y2={104 + i * 56} stroke="var(--line)" stroke-width={6} stroke-linecap="round" />
        <g class="slide-knob" style={{ animationDelay: `${i * 0.3}s` }}>
          <circle cx={180} cy={104 + i * 56} r={10} fill="var(--u)" stroke="currentColor" stroke-width={2} />
        </g>
        <T x={40} y={122 + i * 56} size={12.5} weight={400} anchor="start">
          {a}
        </T>
        <T x={320} y={122 + i * 56} size={12.5} weight={400} anchor="end">
          {b}
        </T>
      </At>
    ))}
    <Head step={step} s={10}>
      Most big projects mix both
    </Head>
    <At step={step} s={10} from="pop">
      <circle cx={140} cy={168} r={84} fill="var(--surface-2)" stroke="currentColor" stroke-width={2} />
      <circle cx={220} cy={168} r={84} fill="var(--u)" opacity={0.85} />
      <T x={100} y={168} size={14}>
        Plan core
      </T>
      <T x={262} y={168} size={14} fill="var(--u-ink)">
        Agile screens
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 10 Extreme programming */
const XP = ['Select\nstories', 'Break into\ntasks', 'Plan\nrelease', 'Build +\ntest', 'Release', 'Evaluate'];
const MESS: [number, number, number][] = [
  [-50, -20, -24],
  [40, 30, 18],
  [-30, 40, 30],
  [60, -30, -12],
];
const xp: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="down">
      <Bob dur={3}>
        <path d="M80 130 Q180 20 280 130 Z" fill="var(--u)" stroke="currentColor" stroke-width={2.5} />
        <path d="M130 130 Q180 50 230 130" fill="none" stroke="currentColor" stroke-width={2} />
        <g stroke="currentColor" stroke-width={1.6}>
          <line x1={84} y1={130} x2={162} y2={204} />
          <line x1={276} y1={130} x2={198} y2={204} />
          <line x1={180} y1={130} x2={180} y2={200} />
        </g>
        <rect x={152} y={200} width={56} height={44} rx={8} fill="var(--surface)" stroke="currentColor" stroke-width={2.5} />
        <Code x={166} y={208} width={28} height={28} aria-hidden="true" />
      </Bob>
      <T x={180} y={272} size={18} display>
        Extreme… programming?
      </T>
    </At>
    <Head step={step} s={2} u={2}>
      Good practice, turned to max
    </Head>
    <At step={step} s={2} u={2} from="pop">
      <path d="M70 220 A110 110 0 0 1 290 220" fill="none" stroke="var(--line)" stroke-width={18} stroke-linecap="round" />
      <path d="M70 220 A110 110 0 0 1 290 220" fill="none" stroke="var(--u)" stroke-width={18} stroke-linecap="round" class="draw-arc" />
      <g class="needle" style={{ transformOrigin: '180px 220px' }}>
        <line x1={180} y1={220} x2={180} y2={128} stroke="currentColor" stroke-width={5} stroke-linecap="round" />
      </g>
      <circle cx={180} cy={220} r={10} fill="currentColor" />
      <T x={180} y={262} size={17} display>
        Testing: all the time
      </T>
    </At>
    <Head step={step} s={3} u={8}>
      XP release cycle
    </Head>
    <At step={step} s={3} u={8} from="fade">
      <Cycle cx={180} cy={170} r={100} labels={XP} lit={step - 2} step={step} s0={3} nodeW={98} run={step >= 8} />
    </At>
    <Head step={step} s={9} u={9}>
      User story
    </Head>
    <At step={step} s={9} u={9} from="pop">
      <g transform="rotate(-3 180 160)">
        <rect x={40} y={74} width={280} height={170} rx={8} fill="#fff7dc" stroke="#c9a34a" stroke-width={2} />
        <line x1={40} y1={112} x2={320} y2={112} stroke="#e3443d" stroke-width={1.5} />
        <text x={60} y={98} font-size={15} font-weight={700} fill="#4a3a10" font-family="var(--font-body)">
          STORY
        </text>
        {['As a student,', 'I want to download', 'my hall ticket.'].map((l, i) => (
          <text key={l} x={60} y={146 + i * 30} font-size={20} fill="#2c2208" font-family="var(--font-body)" font-weight={700}>
            {l}
          </text>
        ))}
      </g>
    </At>
    <Head step={step} s={10} u={10}>
      Test-first
    </Head>
    <At step={step} s={10} u={10} from="left">
      <Card x={20} y={110} w={140} h={80} title="1. Test" icon={Check} tone="accent" />
    </At>
    <At step={step} s={10} u={10} delay={900} from="right">
      <Arrow x1={164} y1={150} x2={196} y2={150} />
      <Card x={200} y={110} w={140} h={80} title="2. Code" icon={Code} />
    </At>
    <Head step={step} s={11} u={11}>
      Pair programming
    </Head>
    <At step={step} s={11} u={11} from="pop">
      <Monitor x={130} y={74} width={100} height={100} stroke-width={1.6} aria-hidden="true" />
      <Person x={90} y={220} s={1.6} />
      <Person x={270} y={220} s={1.6} color="var(--u)" />
      <rect x={140} y={196} width={80} height={12} rx={4} fill="var(--surface-2)" stroke="currentColor" stroke-width={1.5} />
      <T x={180} y={270} size={16} weight={400}>
        two people, one computer
      </T>
    </At>
    <Head step={step} s={12} u={13}>
      Refactor + integrate
    </Head>
    <At step={step} s={12} u={13} from="fade">
      {MESS.map(([dx, dy, r], i) => (
        <rect
          key={i}
          x={40}
          y={200 - i * 34}
          width={120}
          height={28}
          rx={6}
          fill={i === 0 ? 'var(--u)' : 'var(--surface-2)'}
          stroke="currentColor"
          stroke-width={1.5}
          class="tidy"
          style={{ '--from': `translate(${dx}px, ${dy}px) rotate(${r}deg)` } as Record<string, string>}
        />
      ))}
      <T x={100} y={256} size={14} weight={400}>
        clean code, same behaviour
      </T>
    </At>
    <At step={step} s={13} u={13} from="right">
      <line x1={196} y1={140} x2={344} y2={140} stroke="currentColor" stroke-width={4} />
      <path d="M200 80 Q240 80 260 138 M200 200 Q240 200 280 142" fill="none" stroke="currentColor" stroke-width={2.4} />
      <Flow x1={204} y1={82} x2={258} y2={136} n={2} dur={1.4} />
      <Flow x1={204} y1={198} x2={278} y2={144} n={2} dur={1.4} />
      <Mark x={330} y={140} r={13} />
      <T x={270} y={232} size={13} weight={400}>
        merge + test often
      </T>
    </At>
    <Head step={step} s={14}>
      And also
    </Head>
    {[
      ['Small releases', Package],
      ['Simple design', Check],
      ['Sustainable pace', Moon],
      ['Collective ownership', Users],
    ].map(([l, I], i) => (
      <At key={i} step={step} s={14} delay={i * 600} from="left">
        <Card x={30} y={56 + i * 56} w={300} h={46} title={l as string} icon={I as never} tone={i === 2 ? 'accent' : 'plain'} size={15} />
      </At>
    ))}
  </g>
);

/* ---------------------------------------------------------------- 11 Agile project management (Scrum) */
const BACKLOG = ['Feature: login', 'Bug: slow page', 'Change: menu', 'Feature: tracking'];
const RANK = [1, 3, 2, 0]; // after the product owner ranks them, index → new position
const scrum: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="pop">
      <ClipboardList x={110} y={56} width={140} height={140} stroke-width={1.3} aria-hidden="true" />
      <circle cx={258} cy={70} r={22} fill="var(--u)" />
      <T x={258} y={71} size={26} weight={800} fill="var(--u-ink)" display>
        ?
      </T>
      <T x={180} y={240} size={18} display>
        How do we track agile work?
      </T>
    </At>
    <Head step={step} s={2} u={2}>
      Sprint = fixed time box
    </Head>
    <At step={step} s={2} u={2} from="pop">
      <g transform="translate(180 160)">
        <Spin dur={5}>
          <circle r={86} fill="none" stroke="var(--u)" stroke-width={10} stroke-dasharray="120 20" />
        </Spin>
      </g>
      <Timer x={150} y={110} width={60} height={60} aria-hidden="true" />
      <T x={180} y={198} size={18} display>
        2–4 weeks
      </T>
    </At>
    <Head step={step} s={3} u={5}>
      Product backlog
    </Head>
    {BACKLOG.map((l, i) => {
      const pos = step >= 4 ? RANK[i] : i;
      return (
        <At key={l} step={step} s={3} u={5} delay={step === 3 ? i * 300 : 0} from="left">
          <g class="mover" style={{ transform: `translateY(${pos * 54}px)` }}>
            <Card x={14} y={58} w={168} h={46} title={l} size={13.5} tone={pos < 2 && step >= 5 ? 'accent' : 'plain'} />
            {step >= 4 && (
              <g>
                <circle cx={182} cy={81} r={12} fill="currentColor" />
                <T x={182} y={82} size={13} weight={800} fill="var(--bg)">
                  {String(pos + 1)}
                </T>
              </g>
            )}
          </g>
        </At>
      );
    })}
    <At step={step} s={4} u={4} from="right">
      <Card x={214} y={110} w={132} h={80} title="Product owner" sub="ranks the list" icon={User} size={13} />
    </At>
    <At step={step} s={5} u={5} from="right">
      <rect x={210} y={52} width={140} height={232} rx={14} fill="var(--u-soft)" stroke="var(--u)" stroke-width={2.5} />
      <T x={280} y={74} size={15}>
        This sprint
      </T>
      <Flow x1={196} y1={110} x2={262} y2={130} n={2} dur={1.4} />
    </At>
    <Head step={step} s={6} u={6}>
      Daily scrum
    </Head>
    <At step={step} s={6} u={6} from="fade">
      <Sun x={150} y={52} width={60} height={60} color="var(--u)" aria-hidden="true" />
      {['What did I do?', 'What will I do?', 'What is blocking me?'].map((q, i) => (
        <At key={q} step={step} s={6} delay={500 + i * 900} from="left">
          <Card x={40} y={128 + i * 52} w={280} h={42} title={q} size={15} tone={i === 2 ? 'accent' : 'plain'} />
        </At>
      ))}
    </At>
    <Head step={step} s={7} u={8}>
      Scrum Master
    </Head>
    <At step={step} s={7} u={8} from="pop">
      <Person x={250} y={160} s={1.1} />
      <Person x={290} y={176} s={1.1} />
      <Person x={260} y={210} s={1.1} />
      <ShieldCheck x={160} y={100} width={84} height={120} color="var(--u)" stroke-width={1.8} aria-hidden="true" />
      <Flow x1={20} y1={120} x2={150} y2={150} n={2} dur={1.1} color="var(--bad)" />
      <Flow x1={20} y1={220} x2={150} y2={180} n={2} dur={1.3} color="var(--bad)" />
      <T x={70} y={98} size={13} weight={400}>
        distractions
      </T>
    </At>
    <At step={step} s={8} u={8} from="down">
      <Crown x={156} y={236} width={40} height={40} aria-hidden="true" />
      <Mark x={196} y={244} ok={false} r={11} />
      <T x={262} y={258} size={15}>
        not a boss
      </T>
    </At>
    <Head step={step} s={9} u={9}>
      End of sprint
    </Head>
    <At step={step} s={9} u={9} from="pop">
      <Card x={20} y={86} w={150} h={140} title="Shippable" sub="increment" icon={Gift} tone="accent" />
      <Card x={190} y={86} w={150} h={140} title="Sprint" sub="review" icon={Eye} />
    </At>
    <Head step={step} s={10}>
      Velocity
    </Head>
    <At step={step} s={10} from="fade">
      <line x1={40} y1={250} x2={330} y2={250} stroke="currentColor" stroke-width={2} />
      {[90, 120, 140, 150].map((h, i) => (
        <At key={i} step={step} s={10} delay={i * 450} from="up">
          <rect x={64 + i * 68} y={250 - h} width={44} height={h} rx={6} fill={i === 3 ? 'var(--u)' : 'var(--u-soft)'} stroke="currentColor" stroke-width={1.5} />
          <T x={86 + i * 68} y={268} size={13} weight={400}>
            {`Sprint ${i + 1}`}
          </T>
        </At>
      ))}
      <T x={180} y={70} size={14} weight={400}>
        work finished per sprint
      </T>
    </At>
  </g>
);

/* ---------------------------------------------------------------- 12 Scaling agile */
const TEAM_X = [62, 180, 298];
const scaling: Scene = ({ step }) => (
  <g>
    <At step={step} s={1} u={1} from="fade">
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={56 + (i % 3) * 22} cy={130 + Math.floor(i / 3) * 22} r={8} fill="var(--u)" />
      ))}
      <T x={78} y={196} size={15}>
        team of 5
      </T>
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={176 + (i % 10) * 17} cy={70 + Math.floor(i / 10) * 20} r={6} fill="var(--surface-2)" stroke="currentColor" stroke-width={1} class="dot-in" style={{ animationDelay: `${(i % 10) * 40 + Math.floor(i / 10) * 60}ms` }} />
      ))}
      <T x={260} y={226} size={15}>
        500 developers
      </T>
    </At>
    <Head step={step} s={2} u={2}>
      Scaling up
    </Head>
    <At step={step} s={2} u={2} from="up">
      <rect x={120} y={56} width={120} height={200} rx={10} fill="var(--u)" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={136 + (i % 3) * 32} y={72 + Math.floor(i / 3) * 44} width={22} height={28} rx={3} fill="var(--u-ink)" opacity={0.25} />
      ))}
      <T x={180} y={278} size={16} weight={400}>
        agile for one huge system
      </T>
    </At>
    <Head step={step} s={3} u={3}>
      Scaling out
    </Head>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <At key={i} step={step} s={3} u={3} delay={i * 250} from="pop">
        <Building x={34 + (i % 3) * 110} y={64 + Math.floor(i / 3) * 96} width={60} height={60} stroke-width={1.6} aria-hidden="true" />
        <g transform={`translate(${82 + (i % 3) * 110} ${62 + Math.floor(i / 3) * 96})`}>
          <Spin dur={3}>
            <RefreshCw width={22} height={22} color="var(--u)" aria-hidden="true" />
          </Spin>
        </g>
      </At>
    ))}
    <At step={step} s={3} u={3} from="down">
      <T x={180} y={268} size={16} weight={400}>
        agile across a whole company
      </T>
    </At>
    <Head step={step} s={4} u={6}>
      What goes wrong
    </Head>
    {[
      ['Contracts want a\nfixed specification', Lock],
      ['Maintenance needs\ndocuments', FileText],
      ['Teams in different\ncities', MapPin],
    ].map(([l, I], i) => (
      <At key={i} step={step} s={4 + i} u={6} from="left">
        <Card x={30} y={56 + i * 76} w={300} h={64} title={l as string} icon={I as never} tone={step === 4 + i ? 'bad' : 'plain'} size={14.5} />
      </At>
    ))}
    <Head step={step} s={7} u={10}>
      Multi-team Scrum
    </Head>
    {TEAM_X.map((x, i) => (
      <At key={i} step={step} s={7} u={10} delay={i * 300} from="up">
        <circle cx={x} cy={226} r={44} fill="var(--surface)" stroke="currentColor" stroke-width={2} />
        <T x={x} y={210} size={14}>
          {`Team ${'ABC'[i]}`}
        </T>
        <rect x={x - 36} y={228} width={34} height={22} rx={6} fill="var(--u)" />
        <T x={x - 19} y={239} size={11.5} fill="var(--u-ink)">
          PO
        </T>
        <rect x={x + 2} y={228} width={34} height={22} rx={6} fill="var(--surface-2)" />
        <T x={x + 19} y={239} size={11.5}>
          SM
        </T>
      </At>
    ))}
    <At step={step} s={8} u={8} from="down">
      <Card x={100} y={56} w={160} h={52} title="Architects" sub="agree one design" size={14} />
      {TEAM_X.map((x) => (
        <line key={x} x1={x} y1={182} x2={180} y2={110} stroke="currentColor" stroke-width={2} stroke-dasharray="5 4" />
      ))}
    </At>
    <At step={step} s={9} u={9} from="fade">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={30} y1={66 + i * 34} x2={330} y2={66 + i * 34} stroke="var(--line)" stroke-width={4} stroke-linecap="round" />
          <At step={step} s={9} delay={i * 400} from="right">
            <Flag x={240} y={50 + i * 34} width={26} height={26} color="var(--u)" stroke-width={2.4} aria-hidden="true" />
          </At>
        </g>
      ))}
      <line x1={244} y1={44} x2={244} y2={150} stroke="var(--u)" stroke-width={2} stroke-dasharray="4 4" />
      <T x={120} y={162} size={13} weight={400}>
        same release dates
      </T>
    </At>
    <At step={step} s={10} u={10} from="pop">
      <circle cx={180} cy={92} r={46} fill="var(--u)" />
      <T x={180} y={84} size={14} weight={800} fill="var(--u-ink)">
        Scrum of
      </T>
      <T x={180} y={102} size={14} weight={800} fill="var(--u-ink)">
        Scrums
      </T>
      {TEAM_X.map((x) => (
        <Flow key={x} x1={x} y1={182} x2={180} y2={140} n={1} dur={1.6} r={6} />
      ))}
    </At>
    <Head step={step} s={11}>
      Frameworks help
    </Head>
    <At step={step} s={11} from="pop">
      <rect x={24} y={56} width={312} height={150} rx={16} fill="none" stroke="var(--u)" stroke-width={3} stroke-dasharray="10 6" />
      <T x={180} y={80} size={20} weight={800} display fill="var(--u-text)">
        SAFe
      </T>
      {TEAM_X.map((x, i) => (
        <circle key={i} cx={x} cy={150} r={30} fill="var(--surface)" stroke="currentColor" stroke-width={2} />
      ))}
      <Card x={70} y={222} w={220} h={46} title="Old habits resist" icon={Ban} tone="bad" size={14.5} />
    </At>
  </g>
);

export const scenes: Record<string, Scene> = { prof, ethics, cases, models, activities, change, improve, agile, planagile, xp, scrum, scaling };
export const sceneWidth = W;
