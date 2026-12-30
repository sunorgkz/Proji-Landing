import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Timer, X } from 'lucide-react';
import { trackEvent } from '../../analytics';
import { AiShell, Cta } from '../ai/Shell';
import { SketchBolt, SketchEye, SketchQuestion, SketchTarget } from '../ai/Sketches';
import { Act, Fill, Line, Sketch, SketchSun } from '../board/Sketches';
import { Person, box, circ } from '../manager/RoleViz';
import type { Lang } from '../board/copy';
import { PRIORITY } from './copy';
import { Story } from './Story';
import { STORY } from './story.copy';
import './priority.css';

/** /priority: приоритет словами. Историю рассказывает прокрутка (Story), потом посетитель пробует сам. Доска — ИЛЛЮСТРАЦИЯ. */

const SLUG = 'priority';
type Copy = (typeof PRIORITY)[Lang];

/* веса соседних записей: аренда, вывеска, фото; наша запись начинает со «Среднего» */
const NEAR = [90, 67, 33];
const START = 67;
const WEIGHTS = [100, 20, 79];
const tone = (weight: number) => (weight >= 84 ? 'is-high' : weight >= 50 ? 'is-mid' : 'is-low');

type Scene = { phrase: number; step: 'said' | 'set' } | null;

const Demo: React.FC<{ c: Copy['demo']; scene: Scene; onSay: (i: number) => void }> = ({ c, scene, onSay }) => {
  const phrase = scene && c.phrases[scene.phrase];
  const set = scene?.step === 'set';
  const weight = set ? WEIGHTS[scene.phrase] : START;
  const word = set ? phrase!.word : c.levels[1];
  const near = [c.levels[0], c.levels[1], c.levels[2]];
  const rows = [{ name: c.records[0], word, weight, ours: true }, ...NEAR.map((w, i) => ({ name: c.records[i + 1], word: near[i], weight: w, ours: false }))];
  const place = (i: number) => rows.filter((r, k) => r.weight > rows[i].weight || (r.weight === rows[i].weight && (rows[i].ours ? k !== i : k < i && !r.ours))).length;
  return (
    <div className="pr-demo">
      <div className="pr-col glass">
        <h2>{c.col}</h2>
        <ul>
          {rows.map((r, i) => (
            <li key={r.name} className={r.ours ? 'is-ours' : place(i) > place(0) ? 'is-low-shift' : ''} style={{ ['--at' as string]: place(i) }}>
              <span>{r.name}</span>
              <b key={r.word} className={r.ours && set && scene.phrase === 1 ? 'is-own' : tone(r.weight)}>{r.ours && set && scene.phrase === 1 && <Timer size={13} aria-hidden />}{r.word}</b>
              {r.ours && set && <small>{c.why}: {phrase!.why}</small>}
            </li>
          ))}
        </ul>
      </div>
      <div className="pr-talk glass">
        <div className="pr-chat" aria-live="polite">
          <p className="pr-ai"><Sparkles size={16} aria-hidden />{c.ask}</p>
          {phrase && <p className="pr-me" key={`me${scene.phrase}`}>{phrase.say}</p>}
          {phrase && set && (
            <div className="pr-ai is-answer" key={`ai${scene.phrase}`}>
              <strong>{c.levels[1]} {START} <i>→</i> {phrase.word} {weight}</strong><span>{phrase.text}</span>
            </div>
          )}
        </div>
        <div className="pr-say">
          <p className="pr-tags"><span>{c.records[0]}</span><span className="is-on">{c.chip}<X size={12} aria-hidden /></span></p>
          <p className="ai-note">{c.pick}</p>
          <div className="ai-row">
            {c.phrases.map((p, i) => <button key={p.say} type="button" className="ai-chip" aria-pressed={scene?.phrase === i} onClick={() => onSay(i)}>{p.say}</button>)}
          </div>
        </div>
      </div>
    </div>
  );
};

const Kinds: React.FC<{ c: Copy['kinds'] }> = ({ c }) => {
  const [on, setOn] = useState(0);
  const kind = c.items[on];
  return (
    <div className="pr-kinds glass">
      <div className="ai-row" role="group" aria-label={c.h}>
        {c.items.map((k, i) => <button key={k.name} type="button" className="ai-chip" aria-pressed={i === on} onClick={() => setOn(i)}>{k.name}</button>)}
      </div>
      <div className="pr-kind" key={on}>
        <p>{kind.when}</p>
        {typeof kind.rows === 'string' ? <strong className="pr-formula">{kind.rows}</strong> : (
          <ul>{kind.rows.map(([name, w], i) => <li key={name}><span>{name}</span><i style={{ ['--w' as string]: `${w}%`, ['--i' as string]: i }} /><b><span className="pr-sr">{c.weight} </span>{w}</b></li>)}</ul>
        )}
      </div>
    </div>
  );
};

/* список, и человек отмечает своё */
const CARD = 'M44 34C72 31 108 31 138 34L138 122C108 125 72 125 44 122Z';
const SketchPick: React.FC = () => (
  <Sketch><g className="sk-bob"><Fill d={CARD} o={2} /><Line d={CARD} o={0} /><Line d="M60 54C78 53 92 53 106 54" o={1} /><Line d="M60 78C74 77 84 77 96 78" o={1.5} /><Line d="M60 102C76 101 88 101 102 102" o={2} /></g>
    <Act d="M112 76L122 87L156 48" o={3} loop /></Sketch>
);
const YOURS_PICS = [SketchEye, SketchPick, SketchQuestion];

/* обложка, боль: на человека валится всё сразу, и всё срочное (тот же рисунок открывает ролик) */
const SHEETS: [x: number, y: number][] = [[10, 222], [20, 192], [6, 162], [24, 132]];
const SketchPain: React.FC = () => (
  <Sketch w={360} h={260}>
    {SHEETS.map(([x, y], i) => <g key={y}><Fill d={box(x, y, 86, 26)} o={i * 0.5 + 0.6} color={i % 2 ? undefined : 'var(--navy-700)'} dx={5} dy={4} /><Line d={box(x, y, 86, 26)} o={i * 0.5} /><Line d={`M${x + 14} ${y + 14}L${x + 48} ${y + 14}`} o={i * 0.5 + 0.4} /></g>)}
    <Person x={180} by={250} s={1.3} o={0} worried /><Line d="M147 222C124 206 128 184 157 173M213 222C236 206 232 184 203 173" o={1.4} />
    <g className="sk-bob"><Fill d={box(40, 38, 88, 58)} o={2.2} dx={5} dy={4} /><Line d={box(40, 38, 88, 58)} o={1.6} /><Line d="M42 42C58 60 74 70 84 72C94 70 110 60 126 42" o={2} /><Fill d={circ(128, 40, 10)} o={2.6} color="var(--yellow)" dx={0} dy={0} /></g>
    <g className="sk-jolt"><Fill d={circ(284, 74, 30)} o={2.6} dx={5} dy={4} /><Line d={circ(284, 74, 30)} o={2} /><Line d="M258 48C252 38 264 28 273 38M310 48C316 38 304 28 295 38M266 100L258 111M302 100L310 111" o={2.4} /><Act d="M284 74L284 56M284 74L297 81" o={2.8} yellow /></g>
    <g className="sk-jolt is-late"><Fill d={box(276, 154, 48, 88)} o={3} dx={5} dy={4} /><Line d={box(276, 154, 48, 88)} o={2.4} /><Line d="M292 166L308 166" o={2.8} /><Fill d={circ(300, 198, 8)} o={3.2} color="var(--yellow)" dx={0} dy={0} /></g>
    <Act d="M262 180C257 190 257 206 262 216M338 180C343 190 343 206 338 216" o={3.2} yellow />
    <g className="sk-flick"><Fill d="M181 150C157 145 153 124 165 109C169 117 175 118 177 111C174 95 184 83 194 75C192 91 209 100 209 122C209 140 199 149 181 150Z" o={3.6} color="var(--yellow)" dx={0} dy={0} /></g>
  </Sketch>
);
const GAIN_PICS = [SketchSun, SketchTarget, SketchBolt];

const Cards: React.FC<{ items: [string, string][]; pics: React.FC[] }> = ({ items, pics }) => (
  <ul>{items.map(([t, x], i) => { const Pic = pics[i]; return <li key={t} className="glass"><Pic /><h3>{t}</h3><p>{x}</p></li>; })}</ul>
);

const Page: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = PRIORITY[lang];
  const [scene, setScene] = useState<Scene>(null);
  const wait = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /* сменили язык: пример начинается заново */
  useEffect(() => () => { clearTimeout(wait.current); setScene(null); }, [lang]);
  const say = (phrase: number) => {
    clearTimeout(wait.current);
    setScene({ phrase, step: 'said' });
    wait.current = setTimeout(() => setScene({ phrase, step: 'set' }), 750);
    trackEvent('priority_phrase', { lang, phrase });
  };

  return (
    <>
      <div className="ai-col is-wide">
        <section className="ai-hero is-split" aria-labelledby="pr-h">
          <div className="ai-aurora" aria-hidden />
          <div>
            <h1 id="pr-h">{c.hero.h} <span className="pr-pain">{c.hero.grad}</span></h1>
            <p className="ai-lead">{c.hero.sub}</p>
            <div className="ai-actions"><Cta slug={SLUG} place="hero" label={c.cta} lang={lang} /></div>
          </div>
          <figure className="pr-hero"><SketchPain /></figure>
        </section>
      </div>

      <Story lang={lang} />
      <div className="ai-col is-wide"><p className="ai-note">{STORY[lang].illu}</p></div>

      <div className="ai-col is-wide">
        <section className="ai-trust ai-in" aria-labelledby="pr-gain-h">
          <h2 id="pr-gain-h">{c.gain.h}</h2>
          <Cards items={c.gain.items} pics={GAIN_PICS} />
        </section>

        <section className="ai-boardsec ai-in" id="try" aria-labelledby="pr-try-h">
          <h2 id="pr-try-h">{c.turn}</h2>
          <Demo c={c.demo} scene={scene} onSay={say} />
          <p className="ai-note">{c.note}</p>
        </section>

        <section className="ai-boardsec ai-in" id="kinds" aria-labelledby="pr-kinds-h">
          <h2 id="pr-kinds-h">{c.kinds.h}</h2>
          <p className="ai-minute-x">{c.kinds.x}</p>
          <Kinds c={c.kinds} />
        </section>

        <section className="ai-trust ai-in" aria-labelledby="pr-yours-h">
          <h2 id="pr-yours-h">{c.yours.h}</h2>
          <Cards items={c.yours.items} pics={YOURS_PICS} />
        </section>

        <section className="ai-end is-center ai-in">
          <h2>{c.end}</h2>
          <div className="ai-actions"><Cta slug={SLUG} place="final" label={c.cta} lang={lang} /></div>
        </section>
      </div>
    </>
  );
};

const title = (l: Lang) => PRIORITY[l].title;
const desc = (l: Lang) => PRIORITY[l].desc;
const cta = (l: Lang) => PRIORITY[l].cta;
const links = (l: Lang): [string, string][] => [['#how', PRIORITY[l].nav[1]], ['#try', PRIORITY[l].nav[0]], ['#kinds', PRIORITY[l].nav[2]]];

export default function PriorityLanding() {
  return <AiShell slug={SLUG} title={title} desc={desc} cta={cta} links={links}>{l => <Page lang={l} />}</AiShell>;
}
